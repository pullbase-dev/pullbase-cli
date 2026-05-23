// Persistent config stored at ~/.pullbase/config.json
import { homedir } from "node:os";
import { join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";

const CONFIG_DIR = join(homedir(), ".pullbase");
const CONFIG_PATH = join(CONFIG_DIR, "config.json");

const DEFAULTS = {
  apiUrl: process.env.PULLBASE_API_URL ?? "https://pullbase.net",
  wallet: null,
};

export function readConfig() {
  if (!existsSync(CONFIG_PATH)) return { ...DEFAULTS };
  try {
    const raw = readFileSync(CONFIG_PATH, "utf8");
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function writeConfig(next) {
  mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(CONFIG_PATH, JSON.stringify(next, null, 2));
}

export function getConfigPath() {
  return CONFIG_PATH;
}
