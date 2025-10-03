import js from "@eslint/js";
import globals from "globals";

export default [
  // Configuration pour les fichiers .mjs (ES Modules)
  {
    files: ["**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.jest,
        process: "readonly"
      }
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": "warn",
      "no-console": "off",
      "indent": ["error", 2],
      "quotes": ["error", "single"],
      "semi": ["error", "always"]
    }
  },

  // Configuration pour les fichiers .js (CommonJS)
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: {
        ...globals.node,
        ...globals.jest,
        process: "readonly"
      }
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": "warn",
      "no-console": "off",
      "indent": ["error", 2],
      "quotes": ["error", "single"],
      "semi": ["error", "always"]
    }
  },

  // Configuration spécifique pour les tests
  {
    files: ["tests/**/*.js", "tests/**/*.mjs", "**/*.test.js", "**/*.test.mjs"],
    languageOptions: {
      globals: {
        ...globals.jest
      }
    }
  }
];