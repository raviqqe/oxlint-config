import { expect, it } from "vitest";

declare const optional: number | undefined;

it("allows non-null assertions", () => {
  expect(<p>{optional!}</p>).toBeTruthy();
});

it("allows errors without messages", () => {
  expect(<p>{new Error().message}</p>).toBeTruthy();
});
