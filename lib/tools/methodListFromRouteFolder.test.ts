import { expect, test } from "vitest";

import type { RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { methodListFromRouteFolder } from "./methodListFromRouteFolder.ts";

test("returns the methods that the files of a folder answer", () => {
  const root = createRouteTree(
    [
      "users/_middleware.ts",
      "users/PUT.ts",
      "users/GET.ts",
      "users/[id]/GET.ts",
    ].map((path) => ({ module: () => Promise.resolve({}), path })),
  );
  const users = root.childrenList[0] as RouteFolder;
  expect(methodListFromRouteFolder(users)).toEqual(["GET", "PUT"]);
  expect(methodListFromRouteFolder(root)).toEqual([]);
});
