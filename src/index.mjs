import { configCommand } from "./commands/config.mjs";
import { searchCommand } from "./commands/search.mjs";
import { viewCommand } from "./commands/view.mjs";
import { publishCommand } from "./commands/publish.mjs";
import { forkCommand } from "./commands/fork.mjs";

const VERSION = "0.1.0";

const HELP = `pullbase v${VERSION} — CLI for the decentralized AI model hub

Usage:
  pullbase <command> [arguments]

Commands:
  config show                          Show current config
  config set-wallet <0xAddress>        Set your wallet (used as model owner)
  config set-api <url>                 Override the API URL (default: https://pullbase.net)
  config clear-wallet                  Forget your wallet
  config path                          Print the config file path

  search <query>                       Search models on PullBase
  view <modelId>                       Show model details (incl. README)
  publish <metadata.json>              Publish a new model owned by your wallet
  fork <modelId>                       Fork an existing model under your wallet

Environment:
  PULLBASE_API_URL   Override API base URL (default: https://pullbase.net)
  PULLBASE_DEBUG     Show stack traces on error

Auth model:
  PullBase identifies users by wallet address only. The CLI sends your
  configured wallet in the request body, exactly like the web app does.
  There is no signature verification yet — do not store funds at an
  address you only use here.

Examples:
  pullbase config set-wallet 0xabc...
  pullbase search "sentiment classifier"
  pullbase view 42
  pullbase publish ./my-model.json
  pullbase fork 42
`;

export async function main(argv) {
  const [cmd, ...rest] = argv;

  if (!cmd || cmd === "-h" || cmd === "--help" || cmd === "help") {
    console.log(HELP);
    return;
  }
  if (cmd === "-v" || cmd === "--version" || cmd === "version") {
    console.log(VERSION);
    return;
  }

  switch (cmd) {
    case "config":  return configCommand(rest);
    case "search":  return searchCommand(rest);
    case "view":    return viewCommand(rest);
    case "publish": return publishCommand(rest);
    case "fork":    return forkCommand(rest);
    default:
      console.log(HELP);
      throw new Error(`Unknown command: ${cmd}`);
  }
}
