// On Windows, a terminal opened at "d:\" instead of "D:\" makes Vitest load itself twice and crash.
// Starting it from the upper-case path avoids that.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase());
// "--launch" also runs the checks that must pass before the site goes live.
const options = process.argv.slice(2);
const launch = options.includes("--launch");
if (launch) {
  process.env.CHECK_LAUNCH = "1";
  // Vitest does not read .env files by itself.
  for (const file of [".env.local", ".env"]) if (existsSync(file)) process.loadEnvFile(file);
}
const args = [
  "node_modules/vitest/vitest.mjs",
  "run",
  ...(launch ? ["src/lib/launch.test.ts"] : options),
];
process.exit(spawnSync(process.execPath, args, { cwd, stdio: "inherit" }).status ?? 1);
