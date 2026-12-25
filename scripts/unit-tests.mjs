// On Windows, a terminal opened at "d:\" instead of "D:\" makes Vitest load itself twice and crash.
// Starting it from the upper-case path avoids that.
import { spawnSync } from "node:child_process";

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const args = ["node_modules/vitest/vitest.mjs", "run", ...process.argv.slice(2)];
process.exit(spawnSync(process.execPath, args, { cwd, stdio: "inherit" }).status ?? 1);
