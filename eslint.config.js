import eslint from "@eslint/js";

export default [
  {
    ignores: ["node_modules/**", "reports/**", "test-results/**"],
  },
  eslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        process: "readonly",
      },
    },
  },
];
