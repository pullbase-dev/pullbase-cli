#!/usr/bin/env node
import { main } from "../src/index.mjs";

main(process.argv.slice(2)).catch((err) => {
  console.error("\x1b[31m✖\x1b[0m", err.message ?? err);
  if (process.env.PULLBASE_DEBUG) console.error(err.stack);
  process.exit(1);
});
