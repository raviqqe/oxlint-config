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
      files: ["**/*.d.ts"],
      rules: {
        "typescript/triple-slash-reference": "off",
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
    "import/default": "off",
    "import/namespace": "off",
    "import/no-cycle": "error",
    "import/no-default-export": "error",
    "jest/expect-expect": "off",
    "jest/require-to-throw-message": "off",
    "jest/valid-title": ["error", { ignoreTypeOfDescribeName: true }],
    "no-cond-assign": "off",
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
    "no-unassigned-vars": "off",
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
    "react/error-boundaries": "off",
    "react/exhaustive-deps": "off",
    "react/globals": "off",
    "react/immutability": "off",
    "react/incompatible-library": "off",
    "react/jsx-fragments": "error",
    "react/preserve-manual-memoization": "off",
    "react/purity": "off",
    "react/refs": "off",
    "react/self-closing-comp": "error",
    "react/set-state-in-effect": "off",
    "react/set-state-in-render": "off",
    "react/static-components": "off",
    "react/use-memo": "off",
    "react/void-use-memo": "off",
    "sort-keys": ["error", "asc", { caseSensitive: false, natural: true }],
    "typescript/array-type": "error",
    "typescript/explicit-member-accessibility": [
      "error",
      { accessibility: "no-public" },
    ],
    "typescript/no-explicit-any": "error",
    "typescript/no-inferrable-types": "error",
    "typescript/no-non-null-assertion": "error",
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
