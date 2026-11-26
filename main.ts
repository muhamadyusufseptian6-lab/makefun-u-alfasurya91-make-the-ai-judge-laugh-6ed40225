// Make the AI Judge Laugh — one office-life joke, one line, under 200 characters.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (stdlib-only, deterministic).
// The entry must stay a single line of 1–200 UTF-8 characters: the sealed scorer
// rejects anything outside that range, so the text below is written verbatim and
// never assembled from parts at runtime.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Our boss emailed a 47-slide deck about work-life balance at 11:48 p.m. — slide 12 says 'log off on time,' and slide 46 says 'see you at the 7 a.m. standup.'";

const repoDir = dirname(fileURLToPath(import.meta.url));
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The input directory is unused by this entry; read it only to keep the
// harness contract explicit. The repo dir is resolved from this script's
// location, never from process.cwd().
void repoDir;
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
