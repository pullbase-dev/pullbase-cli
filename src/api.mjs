// Thin fetch wrapper for the PullBase HTTP API.
// Honest: there's no signature-based auth — the API trusts the wallet address
// in the request body, same as the web app. Don't pretend otherwise.
import { readConfig } from "./config.mjs";

export async function apiRequest(path, { method = "GET", body = null, query = null } = {}) {
  const { apiUrl } = readConfig();
  const url = new URL(path.replace(/^\//, ""), apiUrl.endsWith("/") ? apiUrl : apiUrl + "/");
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
    }
  }

  const res = await fetch(url, {
    method,
    headers: { "content-type": "application/json", accept: "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let parsed = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = text; }

  if (!res.ok) {
    const detail = typeof parsed === "object" && parsed ? (parsed.error ?? parsed.message ?? JSON.stringify(parsed)) : String(parsed ?? "");
    throw new Error(`API ${method} ${url.pathname} → ${res.status}: ${detail}`);
  }
  return parsed;
}

export function requireWallet() {
  const { wallet } = readConfig();
  if (!wallet) {
    throw new Error("No wallet configured. Run: pullbase config set-wallet 0xYourAddress");
  }
  return wallet;
}
