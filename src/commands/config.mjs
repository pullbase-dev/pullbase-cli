import { readConfig, writeConfig, getConfigPath } from "../config.mjs";

const HELP = `Usage:
  pullbase config show
  pullbase config set-wallet <0xAddress>
  pullbase config set-api <url>          (default: https://pullbase.net)
  pullbase config clear-wallet
  pullbase config path
`;

function isAddress(s) {
  return /^0x[a-fA-F0-9]{40}$/.test(s);
}

export async function configCommand(args) {
  const [sub, value] = args;
  const cfg = readConfig();

  switch (sub) {
    case undefined:
    case "show": {
      console.log("API URL:", cfg.apiUrl);
      console.log("Wallet: ", cfg.wallet ?? "(not set)");
      console.log("Config: ", getConfigPath());
      return;
    }
    case "set-wallet": {
      if (!value || !isAddress(value)) {
        throw new Error("Wallet must be a 42-char 0x-prefixed Ethereum address. Got: " + (value ?? "(nothing)"));
      }
      writeConfig({ ...cfg, wallet: value.toLowerCase() });
      console.log("✓ Wallet saved:", value.toLowerCase());
      console.log("  Saved to:", getConfigPath());
      console.log("  Note: this is not signature-based auth. The API trusts whatever wallet you set here, same as the web app.");
      return;
    }
    case "clear-wallet": {
      writeConfig({ ...cfg, wallet: null });
      console.log("✓ Wallet cleared.");
      return;
    }
    case "set-api": {
      if (!value || !/^https?:\/\//.test(value)) {
        throw new Error("API URL must start with http:// or https://");
      }
      writeConfig({ ...cfg, apiUrl: value.replace(/\/$/, "") });
      console.log("✓ API URL saved:", value);
      return;
    }
    case "path": {
      console.log(getConfigPath());
      return;
    }
    default:
      console.log(HELP);
      throw new Error(`Unknown config subcommand: ${sub}`);
  }
}
