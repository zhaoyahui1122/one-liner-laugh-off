// Entry for the make.fun bounty "One-Liner Laugh-Off".
// The program writes a single line of text into entry.txt inside the
// output folder named by MAKEFUN_OUTPUT_DIR ("/output" by default).
// The file holds the line exactly as written here, with no trailing
// newline added after it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const firstHalf = "My code doesn't have bugs;";
const secondHalf = "it has undocumented features with commitment issues.";
const text = [firstHalf, secondHalf].join(" ");
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text, "utf8");
