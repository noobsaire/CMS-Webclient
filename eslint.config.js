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
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx,vue}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        // Node.js globals
        process: "readonly",
        console: "readonly",
        // Browser globals
        window: "readonly",
        document: "readonly",
      },
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
    },
  },
];
