import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse right after "it works on my machine": the one env var that
// mattered only existed on my laptop, and the demo died at 3:04 p.m.
// in front of the client.
const LINE =
  "because PROD_API_KEY only existed in my .zshrc, and the demo died at 3:04 p.m. in front of the client.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the bounty only judges UTF-8 text of 1-200 characters that is
// not only whitespace, on a single line. Refuse to write an invalid entry
// rather than ship one.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 200 ||
  !/\S/.test(LINE) ||
  LINE.includes("\n")
) {
  throw new Error(
    `Invalid entry: ${[...LINE].length} characters, must be 1-200 non-whitespace characters on a single line.`,
  );
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
