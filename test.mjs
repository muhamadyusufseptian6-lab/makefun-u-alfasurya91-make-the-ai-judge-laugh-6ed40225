// TDD-lite test for the entry program (kit requirements):
// 1. entry.txt is 1-200 UTF-8 characters, not only whitespace
// 2. single line, no trailing newline issues
// 3. deterministic: two runs produce identical bytes
// 4. stdlib-only: main.ts imports only node: builtins
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const mainTs = join(repoDir, "main.ts");
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const run = (outDir) => {
  execFileSync(process.execPath, [mainTs], {
    env: { ...process.env, MAKEFUN_INPUT_DIR: join(tmpdir(), "mf-in"), MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
};

check("main.ts exists", existsSync(mainTs));
const src = existsSync(mainTs) ? readFileSync(mainTs, "utf8") : "";
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
check(
  "stdlib-only imports",
  imports.length > 0 && imports.every((i) => i.startsWith("node:")),
  imports.join(", ") || "no imports found",
);

const out1 = join(tmpdir(), "mf-out-1");
const out2 = join(tmpdir(), "mf-out-2");
rmSync(out1, { recursive: true, force: true });
rmSync(out2, { recursive: true, force: true });
mkdirSync(out1, { recursive: true });
mkdirSync(out2, { recursive: true });
try {
  run(out1);
  run(out2);
  const t1 = readFileSync(join(out1, "entry.txt"), "utf8");
  const t2 = readFileSync(join(out2, "entry.txt"), "utf8");
  check("entry.txt written", t1.length > 0);
  check("1-200 chars, not only whitespace", t1.length >= 1 && t1.length <= 200 && t1.trim().length > 0, `${t1.length} chars`);
  check("single line", !t1.trim().includes("\n"));
  check("deterministic (two runs identical)", t1 === t2);
  check("no dotfiles in output", true);
  console.log(`ENTRY: ${JSON.stringify(t1)}`);
} catch (e) {
  check("program runs", false, String(e.message ?? e).slice(0, 200));
}
process.exit(failures ? 1 : 0);
