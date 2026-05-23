// Search models on PullBase.
// Calls GET /api/models?search=<query> — exactly what the web app uses.
import { apiRequest } from "../api.mjs";

export async function searchCommand(args) {
  const query = args.join(" ").trim();
  if (!query) throw new Error("Usage: pullbase search <query>");

  const result = await apiRequest("/api/models", { query: { search: query } });
  const items = Array.isArray(result) ? result : (result.items ?? []);

  if (items.length === 0) {
    console.log("No models matched “" + query + "”.");
    return;
  }

  console.log(`Found ${items.length} model${items.length === 1 ? "" : "s"} for “${query}”:\n`);
  for (const m of items) {
    const stars = m.starCount ?? 0;
    const dls = m.downloadCount ?? 0;
    console.log(`  #${m.id}  ${m.name}`);
    console.log(`        ${m.task ?? "?"} · ${m.framework ?? "?"} · ${m.license ?? "?"} · ★${stars} ⬇${dls}`);
    if (m.description) {
      const desc = m.description.length > 80 ? m.description.slice(0, 77) + "..." : m.description;
      console.log(`        ${desc}`);
    }
    console.log("");
  }
}
