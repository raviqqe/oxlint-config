import { expect, it } from "vitest";

declare const optional: number | undefined;

it("allows non-null assertions", () => {
  expect(optional!).toBe(0);
});

it("allows errors without messages", () => {
  expect(new Error()).toBeInstanceOf(Error);
});
