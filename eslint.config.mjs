import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Three.js stays inside src/three, so shop pages never download it.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/three/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ regex: "^(three$|three/|@react-three/)" }] },
      ],
    },
  },
  {
    // Three.js objects are changed directly on every frame, which this React rule forbids.
    files: ["src/three/**"],
    rules: { "react-hooks/immutability": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "test-results/**",
    "playwright-report/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
