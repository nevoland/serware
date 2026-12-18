import { expect, test } from "vitest";

import type { RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { notFoundHandlerFromRouteFolder } from "./notFoundHandlerFromRouteFolder.ts";

test("returns the nearest not-found handler, from the folder up", () => {
  const root = createRouteTree(
    ["_404.ts", "api/_404.ts", "api/users/GET.ts", "health/GET.ts"].map(
      (path) => ({ module: () => Promise.resolve({}), path }),
    ),
  );
  const api = root.childrenList[0] as RouteFolder;
  const users = api.childrenList[0] as RouteFolder;
  const health = root.childrenList[1] as RouteFolder;
  expect(notFoundHandlerFromRouteFolder(users)?.path).toBe("api/_404.ts");
  expect(notFoundHandlerFromRouteFolder(health)?.path).toBe("_404.ts");
});

test("returns nothing without a not-found handler", () => {
  const root = createRouteTree([
    { module: () => Promise.resolve({}), path: "GET.ts" },
  ]);
  expect(notFoundHandlerFromRouteFolder(root)).toBeUndefined();
});
