// oxlint-disable-next-line no-restricted-imports
import { ok } from "node:assert";
// oxlint-disable-next-line unicorn/prefer-node-protocol
import { join } from "path";
// oxlint-disable-next-line import/no-cycle
import { cycle } from "./import-cycle.js";
import missingDefault from "./named-exports.js";
import * as namedExports from "./named-exports.js";

declare const array: number[];
declare const condition: boolean;
declare const optional: number | undefined;
declare const record: Record<string, number>;

// oxlint-disable-next-line curly
if (condition) ok(condition);

// oxlint-disable-next-line default-param-last
export const defaultParameterFirst = (first = 0, second: number): number => first + second;

// oxlint-disable-next-line eqeqeq
export const looselyEqual = optional == 0;

// oxlint-disable-next-line eqeqeq
export const looselyEqualNull = optional == null;

// oxlint-disable-next-line guard-for-in
for (const key in record) {
  ok(key);
}

export { missingDefault };

// oxlint-disable-next-line import/namespace
export const missingNamespaceMember = namedExports.missing;

// oxlint-disable-next-line import/no-default-export
export default cycle;

let assigned = 0;

export const assignmentInCondition = (assigned = array.length) ? assigned : 0;

// oxlint-disable-next-line no-console
console.log(join());

// oxlint-disable-next-line no-debugger
debugger;

if (condition) {
  ok(condition);
} else {
  // oxlint-disable-next-line no-lonely-if
  if (optional) {
    ok(optional);
  }
}

// oxlint-disable-next-line no-negated-condition
export const negatedCondition = !condition ? 0 : 1;

export const throwLiteral = (): never => {
  // oxlint-disable-next-line no-throw-literal
  throw "error";
};

let neverAssigned: number | undefined;

export const unassignedVariable = neverAssigned;

// oxlint-disable-next-line no-unused-vars
const unusedVariable = 0;

export const ignoredParameter = (_: number): number => 0;

export const ignoredError = (): void => {
  try {
    ok(condition);
  } catch (_error) {
    ok(optional);
  }
};

const _ignoredVariable = 0;

const { a: ignoredSibling, ...rest } = record;

export { rest };

// oxlint-disable-next-line no-var
export var functionScoped = 0;

// oxlint-disable-next-line object-shorthand
export const longhandProperty = { condition: condition };

// oxlint-disable-next-line one-var
export const firstDeclarator = 0,
  secondDeclarator = 1;

let longhandAssignment = 0;
// oxlint-disable-next-line operator-assignment
longhandAssignment = longhandAssignment + 1;

// oxlint-disable-next-line oxc/erasing-op
export const erasingMultiplication = longhandAssignment * 0;

// oxlint-disable-next-line prefer-arrow-callback
export const anonymousCallback = array.map(function (element) {
  return element;
});

export const namedCallback = array.map(function named(element) {
  return element;
});

// oxlint-disable-next-line prefer-const
let neverReassigned = 0;

let { a: constantProperty, b: reassignedProperty } = record;
reassignedProperty = longhandAssignment;

export { constantProperty, neverReassigned, reassignedProperty };

// oxlint-disable-next-line sort-keys
export const unsortedKeys = { b: 0, a: 1 };

export const naturallySortedKeys = { a: 0, B: 1, c2: 2, c10: 3 };

// oxlint-disable-next-line typescript/array-type
export const genericArray: Array<number> = [];

export class PublicMembers {
  // oxlint-disable-next-line typescript/explicit-member-accessibility
  public publicField = 0;

  // oxlint-disable-next-line typescript/explicit-member-accessibility
  constructor(public readonly publicParameter: number) {}
}

// oxlint-disable-next-line typescript/no-explicit-any
export const explicitAny = (): any => 0;

// oxlint-disable-next-line typescript/no-inferrable-types
export const inferrableType: number = 0;

// oxlint-disable-next-line typescript/no-non-null-assertion
export const nonNullAssertion = optional!;

// oxlint-disable-next-line typescript/prefer-as-const
export const literalAssertion = "literal" as "literal";

export enum UninitializedEnum {
  // oxlint-disable-next-line typescript/prefer-enum-initializers
  Member,
}

// oxlint-disable-next-line typescript/prefer-for-of
for (let index = 0; index < array.length; index++) {
  ok(array[index]);
}

// oxlint-disable-next-line unicorn/error-message
export const errorWithoutMessage = new Error();

if (condition) {
  // oxlint-disable-next-line unicorn/no-lonely-if
  if (optional) {
    ok(optional);
  }
}

// oxlint-disable-next-line unicorn/prefer-at
export const lastByLength = array[array.length - 1];

// oxlint-disable-next-line unicorn/prefer-number-properties
export const globalInfinity = Infinity;
