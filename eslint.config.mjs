import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  // Ignore specific files and folders
  globalIgnores([
    // Default Next.js ignores
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Additions for your repo
    "node_modules/**",
    "public/**",
    "coverage/**",
    "depcheck-result.json",
    "scripts/**",
  ]),

  // Apply Next.js + TypeScript configurations
  ...nextVitals,
  ...nextTs,

  // You can still override or add custom rules here
  {
    rules: {
      // Allow CommonJS imports in scripts (we disable for the entire project,
      // but script files are also ignored by the globalIgnores above)
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ]
    }
  }
]);
