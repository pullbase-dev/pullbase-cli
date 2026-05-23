// Fork an existing model under your wallet.
// Calls POST /api/models/:id/fork with { ownerAddress }.
import { apiRequest, requireWallet } from "../api.mjs";

export async function forkCommand(args) {
  const [id] = args;
  if (!id || !/^\d+$/.test(id)) throw new Error("Usage: pullbase fork <modelId>");
  const wallet = requireWallet();

  console.log("Forking model #" + id + " as " + wallet + "...");
  const result = await apiRequest(`/api/models/${id}/fork`, {
    method: "POST",
    body: { ownerAddress: wallet },
  });

  if (!result?.id) throw new Error("Unexpected response: " + JSON.stringify(result));
  console.log("✓ Created fork #" + result.id);
  console.log("  URL: " + (process.env.PULLBASE_WEB_URL ?? "https://pullbase.net") + "/models/" + result.id);
}
