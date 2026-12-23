import { expect, test } from "vitest";

import type { RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { middlewareListFromRouteFolder } from "./middlewareListFromRouteFolder.ts";

test("returns the middlewares of a folder and its parents, root first", () => {
  const root = createRouteTree(
    [
      "_middleware.ts",
      "api/_middleware.ts",
      "api/users/GET.ts",
      "api/users/[id]/_middleware.ts",
      "api/users/[id]/GET.ts",
    ].map((path) => ({ module: () => Promise.resolve({}), path })),
  );
  const api = root.childrenList[0] as RouteFolder;
  const users = api.childrenList[0] as RouteFolder;
  const id = users.childrenList[1] as RouteFolder;
  expect(middlewareListFromRouteFolder(root).map(({ path }) => path)).toEqual([
    "_middleware.ts",
  ]);
  expect(middlewareListFromRouteFolder(users).map(({ path }) => path)).toEqual([
    "_middleware.ts",
    "api/_middleware.ts",
  ]);
  expect(middlewareListFromRouteFolder(id).map(({ path }) => path)).toEqual([
    "_middleware.ts",
    "api/_middleware.ts",
    "api/users/[id]/_middleware.ts",
  ]);
});
