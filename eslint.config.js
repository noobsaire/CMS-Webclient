import tsParser from "@typescript-eslint/parser";
import vueParser from "vue-eslint-parser";

export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/.nuxt/**",
      "**/dist/**",
      "**/.output/**",
      "**/build/**",
      "**/.turbo/**",
    ],
  },
  // General rules for JS/TS files
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        process: "readonly",
        console: "readonly",
        window: "readonly",
        document: "readonly",
      },
    },
    plugins: {
      "@typescript-eslint": {},
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
    },
  },
  // Vue single-file component handling
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: [".vue"],
      },
    },
    plugins: {
      vue: {},
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
    },
  },
];
