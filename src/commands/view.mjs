// Fetch and pretty-print a single model.
import { apiRequest } from "../api.mjs";

export async function viewCommand(args) {
  const [id] = args;
  if (!id || !/^\d+$/.test(id)) throw new Error("Usage: pullbase view <modelId>");

  const m = await apiRequest(`/api/models/${id}`);
  if (!m || !m.id) throw new Error("Model not found.");

  console.log(`\n  ${m.name}  (#${m.id})`);
  console.log(`  ${"─".repeat(60)}`);
  console.log(`  Task:        ${m.task ?? "—"}`);
  console.log(`  Framework:   ${m.framework ?? "—"}`);
  console.log(`  License:     ${m.license ?? "—"}`);
  console.log(`  Parameters:  ${m.parameterCount ?? "—"}`);
  console.log(`  Owner:       ${m.ownerAddress ?? "—"}`);
  console.log(`  Stars:       ${m.starCount ?? 0}`);
  console.log(`  Downloads:   ${m.downloadCount ?? 0}`);
  if (m.ipfsCid) console.log(`  IPFS CID:    ${m.ipfsCid}`);
  if (m.tokenId) console.log(`  Token ID:    ${m.tokenId} (chain ${m.chainId ?? "?"})`);
  if (m.tags?.length) console.log(`  Tags:        ${m.tags.join(", ")}`);
  if (m.description) console.log(`\n  ${m.description}`);
  if (m.readme) {
    console.log(`\n  README\n  ${"─".repeat(60)}`);
    console.log(m.readme.split("\n").map((l) => "  " + l).join("\n"));
  }
  console.log("");
}
