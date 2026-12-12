// oxlint-disable-next-line no-restricted-imports
import { ok } from "node:assert";
// oxlint-disable-next-line import/no-duplicates
import { equal } from "node:assert/strict";
import { notEqual } from "node:assert/strict";
// oxlint-disable-next-line typescript/consistent-type-imports
import { OxlintConfig } from "oxlint";
// oxlint-disable-next-line unicorn/prefer-node-protocol
import { join } from "path";
// oxlint-disable-next-line import/no-cycle
import { cycle } from "./import-cycle.js";
import missingDefault from "./named-exports.js";
import * as namedExports from "./named-exports.js";
import namedExportsSource from "./named-exports.js?raw";

declare const array: number[];
declare const condition: boolean;
declare const optional: number | undefined;
declare const record: Record<string, number>;

// oxlint-disable-next-line array-callback-return
array.forEach((element) => element);

array.forEach((element) => void ok(element));

// oxlint-disable-next-line curly
if (condition) ok(condition);

switch (array.length) {
  // oxlint-disable-next-line default-case-last
  default:
    ok(condition);
    break;
  case 0:
    ok(optional);
}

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

export { missingDefault, namedExportsSource };

// oxlint-disable-next-line import/namespace
export const missingNamespaceMember = namedExports.missing;

// oxlint-disable-next-line import/no-default-export
export default cycle;

export { equal, notEqual };

// oxlint-disable-next-line no-array-constructor
export const arrayConstructor = new Array(0, 1);

switch (array.length) {
  case 0:
    // oxlint-disable-next-line no-case-declarations
    const caseDeclaration = 0;
    ok(caseDeclaration);
}

let assigned = 0;

export const assignmentInCondition = (assigned = array.length) ? assigned : 0;

// oxlint-disable-next-line no-console
console.log(join());

export class ReturningConstructor {
  constructor() {
    // oxlint-disable-next-line no-constructor-return
    return { value: 0 };
  }
}

// oxlint-disable-next-line no-debugger
debugger;

loop: for (const element of array) {
  if (element) {
    // oxlint-disable-next-line no-extra-label
    break loop;
  }
}

switch (array.length) {
  case 0:
    ok(condition);
  // oxlint-disable-next-line no-fallthrough
  case 1:
    ok(optional);
}

// oxlint-disable-next-line no-label-var
export const labelWithParameterName = (rows: number[][]): void => {
  rows: for (const row of rows) {
    for (const element of row) {
      if (element) {
        continue rows;
      }
    }
  }
};

// oxlint-disable-next-line no-labels
labeledBlock: {
  if (condition) {
    // oxlint-disable-next-line no-labels
    break labeledBlock;
  }

  ok(condition);
}

labeledLoop: for (const element of array) {
  for (const other of array) {
    if (element === other) {
      continue labeledLoop;
    }
  }
}

// oxlint-disable-next-line no-lone-blocks
{
  ok(condition);
}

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

// oxlint-disable-next-line no-proto
export const prototypeAccessor = record.__proto__;

// oxlint-disable-next-line no-prototype-builtins
export const prototypeBuiltin = record.hasOwnProperty("key");

// oxlint-disable-next-line no-regex-spaces
export const consecutiveRegexSpaces = /a  b/;

// oxlint-disable-next-line no-script-url
export const scriptUrl = "javascript:void(0)";

// oxlint-disable-next-line no-self-compare
export const selfComparison = array.length === array.length;

// oxlint-disable-next-line no-sequences
export const parenthesizedSequence = (ok(condition), 0);

// oxlint-disable-next-line no-template-curly-in-string
export const placeholderInString = "${condition}";

export const throwLiteral = (): never => {
  // oxlint-disable-next-line no-throw-literal
  throw "error";
};

let neverAssigned: number | undefined;

export const unassignedVariable = neverAssigned;

// oxlint-disable-next-line no-unneeded-ternary
export const unneededTernary = condition ? true : false;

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

// oxlint-disable-next-line no-use-before-define
export const usedBeforeDefinition = definedAfterUse;

const definedAfterUse = 0;

export const hoistedFunctionCall = hoistedFunction();

function hoistedFunction(): number {
  return 0;
}

export const createLaterClass = (): LaterClass => new LaterClass();

class LaterClass {}

export const getLaterEnumMember = (): LaterEnum => LaterEnum.Member;

enum LaterEnum {
  Member = 0,
}

export const getLaterVariable = (): number => laterVariable;

const laterVariable = 0;

export { exportedBeforeDefinition };

const exportedBeforeDefinition = 0;

// oxlint-disable-next-line no-useless-computed-key
export const computedKey = { ["key"]: 0 };

export class UselessConstructor {
  // oxlint-disable-next-line no-useless-constructor
  constructor() {}
}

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

// oxlint-disable-next-line oxc/approx-constant
export const approximatePi = 3.1415;

// oxlint-disable-next-line oxc/erasing-op
export const erasingMultiplication = longhandAssignment * 0;

// oxlint-disable-next-line oxc/misrefactored-assign-op
longhandAssignment += longhandAssignment + 1;

// oxlint-disable-next-line oxc/no-accumulating-spread
export const accumulatingSpread = array.reduce((elements, element) => [...elements, element], []);

// oxlint-disable-next-line oxc/no-const-enum
export const enum ConstantEnum {
  Member = 0,
}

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

// oxlint-disable-next-line prefer-exponentiation-operator
export const mathPower = Math.pow(2, 3);

// oxlint-disable-next-line prefer-numeric-literals
export const parsedBinary = Number.parseInt("101", 2);

// oxlint-disable-next-line prefer-object-has-own
export const ownPropertyCall = Object.prototype.hasOwnProperty.call(record, "key");

// oxlint-disable-next-line prefer-regex-literals
export const regexConstructor = new RegExp("a");

export function argumentsObject(): number {
  // oxlint-disable-next-line prefer-rest-params
  return arguments[0];
}

// oxlint-disable-next-line radix
export const parsedWithoutRadix = Number.parseInt("0");

// oxlint-disable-next-line sort-keys
export const unsortedKeys = { b: 0, a: 1 };

export const naturallySortedKeys = { a: 0, B: 1, c2: 2, c10: 3 };

export interface NonAdjacentOverloads {
  // oxlint-disable-next-line typescript/adjacent-overload-signatures
  method(value: number): void;
  otherMethod(): void;
  method(value: string): void;
}

// oxlint-disable-next-line typescript/array-type
export const genericArray: Array<number> = [];

export type { OxlintConfig };

export type ImportTypeAnnotation = import("oxlint").OxlintConfig;

export class PublicMembers {
  // oxlint-disable-next-line typescript/explicit-member-accessibility
  public publicField = 0;

  // oxlint-disable-next-line typescript/explicit-member-accessibility
  constructor(public readonly publicParameter: number) {}
}

// oxlint-disable-next-line typescript/no-empty-object-type
export type EmptyObject = {};

// oxlint-disable-next-line typescript/no-empty-object-type
export interface EmptyInterface {}

export interface SingleExtension extends Error {}

// oxlint-disable-next-line typescript/no-explicit-any
export const explicitAny = (): any => 0;

// oxlint-disable-next-line typescript/no-inferrable-types
export const inferrableType: number = 0;

// oxlint-disable-next-line typescript/no-invalid-void-type
export type VoidUnion = number | void;

export type VoidThis = (this: void) => number;

// oxlint-disable-next-line typescript/no-non-null-assertion
export const nonNullAssertion = optional!;

// oxlint-disable-next-line typescript/no-unnecessary-type-constraint
export type UnknownConstraint<Value extends unknown> = Value;

// oxlint-disable-next-line typescript/no-unsafe-function-type
export type UnsafeFunction = Function;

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

export interface CallSignature {
  // oxlint-disable-next-line typescript/prefer-function-type
  (): void;
}

export enum NonLiteralEnum {
  // oxlint-disable-next-line typescript/prefer-literal-enum-member
  Member = array.length,
}

export enum BitwiseEnum {
  Member = 1 << 1,
}

// oxlint-disable-next-line typescript/prefer-ts-expect-error
// @ts-ignore
export const ignoredTypeError: number = "";

// oxlint-disable-next-line unicorn/error-message
export const errorWithoutMessage = new Error();

// oxlint-disable-next-line unicorn/no-document-cookie
document.cookie = "key=value";

// oxlint-disable-next-line unicorn/no-instanceof-array
export const arrayInstanceCheck = record instanceof Array;

if (condition) {
  // oxlint-disable-next-line unicorn/no-lonely-if
  if (optional) {
    ok(optional);
  }
}

// oxlint-disable-next-line unicorn/no-static-only-class
export class StaticOnlyClass {
  static value = 0;
}

switch (array.length) {
  // oxlint-disable-next-line unicorn/no-useless-switch-case
  case 0:
  default:
    ok(condition);
}

// oxlint-disable-next-line unicorn/prefer-array-flat-map
export const flatMapped = array.map((element) => [element]).flat();

// oxlint-disable-next-line unicorn/prefer-array-index-of
export const equalElementIndex = array.findIndex((element) => element === 0);

// oxlint-disable-next-line unicorn/prefer-at
export const lastByLength = array[array.length - 1];

// oxlint-disable-next-line unicorn/prefer-date-now
export const currentTime = new Date().getTime();

// oxlint-disable-next-line unicorn/prefer-dom-node-text-content
export const innerText = document.body.innerText;

// oxlint-disable-next-line unicorn/prefer-math-min-max
export const ternaryMinimum = (value: number): number => (value < 1 ? value : 1);

// oxlint-disable-next-line unicorn/prefer-number-properties
export const globalInfinity = Infinity;
