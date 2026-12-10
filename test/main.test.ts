import { describe, expect, it } from "vitest";

declare const optional: number | undefined;

// oxlint-disable-next-line jest/no-export
export const value = 0;

describe(Number.name, () => {
  it("passes without assertions", () => {});

  // oxlint-disable-next-line jest/no-disabled-tests
  it.skip("is skipped", () => {
    expect(value).toBe(0);
  });

  // oxlint-disable-next-line jest/no-focused-tests
  it.only("is focused", () => {
    expect(value).toBe(0);
  });

  it("expects a throw without a message", () => {
    expect(() => {
      throw new Error("error");
    }).toThrow();
  });

  // oxlint-disable-next-line jest/valid-title
  it(" has a leading space", () => {
    expect(value).toBe(0);
  });

  it("allows non-null assertions", () => {
    expect(optional!).toBe(value);
  });

  it("allows errors without messages", () => {
    expect(new Error()).toBeInstanceOf(Error);
  });
});
