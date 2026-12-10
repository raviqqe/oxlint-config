// oxlint-disable-next-line no-restricted-imports
import { ok } from "node:assert";
// oxlint-disable-next-line unicorn/prefer-node-protocol
import { join } from "path";
// oxlint-disable-next-line import/no-cycle
import { cycle } from "./import-cycle.js";

declare const array: number[];
declare const condition: boolean;
declare const optional: number | undefined;
declare const record: Record<string, number>;

// oxlint-disable-next-line curly
if (condition) ok(condition);

// oxlint-disable-next-line default-param-last
export const defaultParameter = (first = 0, second: number): number =>
  first + second;

// oxlint-disable-next-line eqeqeq
export const looselyEqual = optional == 0;

export const nullish = optional == null;

// oxlint-disable-next-line guard-for-in
for (const key in record) {
  ok(key);
}

// oxlint-disable-next-line import/no-default-export
export default cycle;

// oxlint-disable-next-line no-console
console.log(join());

if (condition) {
  ok(condition);
} else {
  // oxlint-disable-next-line no-lonely-if
  if (optional) {
    ok(optional);
  }
}

// oxlint-disable-next-line no-negated-condition
export const negated = !condition ? 0 : 1;

export const throwLiteral = (): never => {
  // oxlint-disable-next-line no-throw-literal
  throw "error";
};

// oxlint-disable-next-line no-unused-vars
const unused = 0;

export const ignoredParameter = (_: number): number => 0;

export const ignoredError = (): void => {
  try {
    ok(condition);
  } catch (_error) {
    ok(optional);
  }
};

const _ignored = 0;

const { a: sibling, ...rest } = record;

export { rest };

// oxlint-disable-next-line no-var
export var variable = 0;

// oxlint-disable-next-line object-shorthand
export const longhand = { condition: condition };

// oxlint-disable-next-line one-var
export const first = 0,
  second = 1;

let sum = 0;
// oxlint-disable-next-line operator-assignment
sum = sum + 1;

export const callbacks = [
  // oxlint-disable-next-line prefer-arrow-callback
  array.map(function (element) {
    return element;
  }),
  array.map(function named(element) {
    return element;
  }),
];

// oxlint-disable-next-line prefer-const
let constant = 0;

let { a: destructured, b: reassigned } = record;
reassigned = sum;

export { constant, destructured, reassigned };

// oxlint-disable-next-line sort-keys
export const unsorted = { b: 0, a: 1 };

export const sorted = { a: 0, B: 1, c2: 2, c10: 3 };

// oxlint-disable-next-line typescript/array-type
export const genericArray: Array<number> = [];

export class Class {
  // oxlint-disable-next-line typescript/explicit-member-accessibility
  public field = 0;

  // oxlint-disable-next-line typescript/explicit-member-accessibility
  constructor(public readonly parameter: number) {}
}

// oxlint-disable-next-line typescript/no-explicit-any
export const explicitAny = (): any => 0;

// oxlint-disable-next-line typescript/no-inferrable-types
export const inferrable: number = 0;

// oxlint-disable-next-line typescript/no-non-null-assertion
export const nonNull = optional!;

// oxlint-disable-next-line typescript/prefer-as-const
export const literal = "literal" as "literal";

export enum Enum {
  // oxlint-disable-next-line typescript/prefer-enum-initializers
  Member,
}

// oxlint-disable-next-line typescript/prefer-for-of
for (let index = 0; index < array.length; index++) {
  ok(array[index]);
}

// oxlint-disable-next-line unicorn/error-message
export const error = new Error();

if (condition) {
  // oxlint-disable-next-line unicorn/no-lonely-if
  if (optional) {
    ok(optional);
  }
}

// oxlint-disable-next-line unicorn/prefer-at
export const last = array[array.length - 1];

// oxlint-disable-next-line unicorn/prefer-number-properties
export const infinity = Infinity;
