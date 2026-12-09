import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "When code 'works on my machine,' diff prod against local before rereading it — versions, env vars, timezone, clock, one real payload — because the bug lives in the delta.";

// Gate: 1-200 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 200) throw new Error("entry outside gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
