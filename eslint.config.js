import importAlias from "@dword-design/eslint-plugin-import-alias";
import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import react from "eslint-plugin-react";
import globals from "globals";
import eslintTS from "typescript-eslint";

const files = ["src/**/*.{ts,tsx}"];

export default defineConfig(
  { ...eslint.configs.recommended, files },
  eslintTS.configs.recommended.map((cfg) => ({ ...cfg, files })),
  {
    name: "repro/typescript",
    files,
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: globals.es2015,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        warnOnUnsupportedTypeScriptVersion: true,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-exports": "warn",
      "@typescript-eslint/consistent-type-imports": "warn",
    },
  },
  {
    name: "repro/react",
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true, jsxPragma: null } },
    },
    plugins: { react },
    settings: { react: { version: "detect" } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,

      // Overzealous, and doesn't work with typescript
      "react/prop-types": "off",
    },
  },
  {
    name: "repro/ts-paths",
    files,
    ...importAlias.configs.recommended,
  },
);
