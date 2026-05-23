<h1>@pullbase/cli</h1>
<p>
  <a href="https://pullbase.net"><img src="https://img.shields.io/badge/Live-pullbase.net-6366f1?style=flat-square" /></a>
  <a href="https://www.npmjs.com/package/@pullbase/cli"><img src="https://img.shields.io/npm/v/@pullbase/cli?style=flat-square&color=cb3837&logo=npm" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" /></a>
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs" />
</p>

Official command-line interface for [PullBase](https://pullbase.net) — the decentralized AI model hub.

## Install

```bash
# Global install
npm install -g @pullbase/cli

# Or run without installing
npx @pullbase/cli --help
```

## Quick Start

```bash
# Configure your wallet address
pullbase config set-wallet 0xYourEthereumAddress

# Search models
pullbase search "stable diffusion"

# View a model
pullbase view 42

# Publish a new model
pullbase publish model.json

# Fork an existing model
pullbase fork 42
```

## Commands

| Command | Description |
|---|---|
| `pullbase search <query>` | Search the model catalogue |
| `pullbase view <id>` | Print model details + README |
| `pullbase publish <file.json>` | Publish a new model |
| `pullbase fork <id>` | Fork an existing model under your wallet |
| `pullbase config set-wallet <0x..>` | Save your wallet address |
| `pullbase config set-api <url>` | Override API URL (default: api.pullbase.net) |
| `pullbase config show` | Show current config |
| `pullbase config clear-wallet` | Remove saved wallet |

## Publish File Format

Create a `model.json` file:

```json
{
  "name": "my-model-v1",
  "description": "A concise description of what this model does.",
  "task": "text-classification",
  "framework": "pytorch",
  "license": "apache-2.0",
  "parameterCount": "120M",
  "tags": ["nlp", "classification"],
  "readme": "# my-model-v1\n\nDetailed README in Markdown.",
  "ipfsCid": "bafyrei...",
  "isOnChain": false
}
```

Required fields: `name`, `task`, `framework`, `license`.
The CLI fills in `ownerAddress` from your saved wallet.

## Auth Disclosure

PullBase identifies users by wallet address — there is **no signature verification** yet. The CLI sends your configured wallet in the request body, exactly like the web app. This means the API trusts your wallet claim at face value. Do not use a wallet with significant funds for CLI publishing until on-chain signature verification is implemented.

## Config File

Config is stored at `~/.pullbase/config.json`:

```json
{
  "walletAddress": "0x...",
  "apiUrl": "https://api.pullbase.net"
}
```

## Requirements

- Node.js ≥ 18 (uses built-in fetch)
- No runtime dependencies

## License

MIT © [PullBase](https://pullbase.net)
