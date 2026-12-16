import { expect, test } from "vitest";

import { isChildPath } from "./isChildPath.ts";

test("validates child path", () => {
  expect(isChildPath("/a", "/a")).toBe(true);
  expect(isChildPath("/a", "/a/")).toBe(true);
  expect(isChildPath("/a", "/a/b")).toBe(true);
});

test("rejects non-child path", () => {
  expect(isChildPath("/a", "/b")).toBe(false);
  expect(isChildPath("/a", "/")).toBe(false);
});
