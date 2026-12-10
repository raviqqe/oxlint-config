import type { OxlintConfig } from "oxlint";

const config = {
  categories: {
    correctness: "error",
  },
  overrides: [
    {
      files: ["**/*.config.js", "**/*.config.ts", "**/*.d.ts"],
      rules: {
        "import/no-default-export": "off",
      },
    },
    {
      files: ["**/*.test.ts", "**/*.test.tsx"],
      rules: {
        "typescript/no-non-null-assertion": "off",
        "unicorn/error-message": "off",
      },
    },
  ],
  plugins: [
    "import",
    // Jest rules also cover Vitest tests.
    "jest",
    "jsx-a11y",
    "oxc",
    "react",
    "typescript",
    "unicorn",
  ],
  rules: {
    curly: "error",
    "default-param-last": "error",
    eqeqeq: ["error", "always", { null: "ignore" }],
    "guard-for-in": "error",
    "import/no-cycle": "error",
    "import/no-default-export": "error",
    "jest/no-disabled-tests": "error",
    "jest/no-export": "error",
    "jest/no-focused-tests": "error",
    "jest/valid-title": ["error", { ignoreTypeOfDescribeName: true }],
    "no-console": "error",
    "no-lonely-if": "error",
    "no-negated-condition": "error",
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            message: "Use node:assert/strict instead.",
            name: "node:assert",
          },
        ],
      },
    ],
    "no-throw-literal": "error",
    "no-unused-vars": [
      "error",
      {
        argsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
        ignoreRestSiblings: true,
        varsIgnorePattern: "^_",
      },
    ],
    "no-var": "error",
    "object-shorthand": "error",
    "one-var": ["error", "never"],
    "operator-assignment": "error",
    "prefer-arrow-callback": ["error", { allowNamedFunctions: true }],
    "prefer-const": ["error", { destructuring: "all" }],
    "react/exhaustive-deps": "off",
    "react/jsx-fragments": "error",
    "react/self-closing-comp": "error",
    "sort-keys": ["error", "asc", { caseSensitive: false, natural: true }],
    "typescript/array-type": "error",
    "typescript/explicit-member-accessibility": [
      "error",
      {
        accessibility: "no-public",
        overrides: { parameterProperties: "no-public" },
      },
    ],
    "typescript/no-explicit-any": "error",
    "typescript/no-inferrable-types": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/prefer-as-const": "error",
    "typescript/prefer-enum-initializers": "error",
    "typescript/prefer-for-of": "error",
    "unicorn/error-message": "error",
    "unicorn/filename-case": [
      "error",
      { cases: { kebabCase: true, pascalCase: true } },
    ],
    "unicorn/no-lonely-if": "error",
    "unicorn/prefer-at": "error",
    "unicorn/prefer-node-protocol": "error",
    "unicorn/prefer-number-properties": ["error", { checkInfinity: true }],
  },
} satisfies OxlintConfig;

// biome-ignore lint/style/noDefaultExport: External API
export default config; // oxlint-disable-line import/no-default-export
