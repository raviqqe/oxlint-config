import { beforeEach, describe, expect, it, vi } from "vitest";

declare const optional: number | undefined;

const value = 0;

describe(Number.name, () => {
  it("passes without assertions", () => {});

  // oxlint-disable-next-line vitest/no-disabled-tests
  it.skip("is skipped", () => {
    expect(value).toBe(0);
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // oxlint-disable-next-line vitest/no-duplicate-hooks
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // oxlint-disable-next-line vitest/no-focused-tests
  it.only("is focused", () => {
    expect(value).toBe(0);
  });

  it("has an identical title", () => {
    expect(value).toBe(0);
  });

  // oxlint-disable-next-line vitest/no-identical-title
  it("has an identical title", () => {
    expect(value).toBe(0);
  });

  it("creates a mock without type parameters", () => {
    const mock = vi.fn(() => value);

    expect(mock()).toBe(value);
  });

  it("expects a throw without a message", () => {
    // oxlint-disable-next-line vitest/require-to-throw-message
    expect(() => JSON.parse("")).toThrow();
  });

  // oxlint-disable-next-line vitest/valid-title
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
