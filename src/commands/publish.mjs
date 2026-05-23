// Publish a new model from a JSON metadata file.
// File format (matches POST /api/models body):
// {
//   "name": "...",
//   "description": "...",
//   "task": "text-classification",
//   "framework": "pytorch",
//   "license": "apache-2.0",
//   "parameterCount": "200M",      // optional
//   "tags": ["nlp", "sentiment"],   // optional
//   "readme": "# ...",              // optional
//   "ipfsCid": "bafy...",           // optional (set if you already pinned)
//   "isOnChain": false              // optional
// }
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { apiRequest, requireWallet } from "../api.mjs";

export async function publishCommand(args) {
  const [file] = args;
  if (!file) throw new Error("Usage: pullbase publish <metadata.json>");
  const wallet = requireWallet();

  const path = resolve(process.cwd(), file);
  let body;
  try {
    body = JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    throw new Error(`Could not read or parse ${path}: ${e.message}`);
  }

  const required = ["name", "task", "framework", "license"];
  const missing = required.filter((k) => !body[k]);
  if (missing.length) throw new Error("metadata.json missing required fields: " + missing.join(", "));

  body.ownerAddress = wallet;

  console.log("Publishing as wallet:", wallet);
  console.log("Name:                ", body.name);

  const result = await apiRequest("/api/models", { method: "POST", body });
  if (!result?.id) throw new Error("Unexpected response: " + JSON.stringify(result));

  console.log("\n✓ Published model #" + result.id);
  console.log("  URL: " + (process.env.PULLBASE_WEB_URL ?? "https://pullbase.net") + "/models/" + result.id);
}
