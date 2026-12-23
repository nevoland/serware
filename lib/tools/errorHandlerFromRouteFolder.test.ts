import { expect, test } from "vitest";

import type { RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { errorHandlerFromRouteFolder } from "./errorHandlerFromRouteFolder.ts";

test("returns the nearest error handler, from the folder up", () => {
  const root = createRouteTree(
    ["_error.ts", "api/_error.ts", "api/users/GET.ts", "health/GET.ts"].map(
      (path) => ({ module: () => Promise.resolve({}), path }),
    ),
  );
  const api = root.childrenList[0] as RouteFolder;
  const users = api.childrenList[0] as RouteFolder;
  const health = root.childrenList[1] as RouteFolder;
  expect(errorHandlerFromRouteFolder(users)?.path).toBe("api/_error.ts");
  expect(errorHandlerFromRouteFolder(api)?.path).toBe("api/_error.ts");
  expect(errorHandlerFromRouteFolder(health)?.path).toBe("_error.ts");
  // The next one up
  expect(errorHandlerFromRouteFolder(api.parent!)?.path).toBe("_error.ts");
});

test("returns nothing without an error handler", () => {
  const root = createRouteTree([
    { module: () => Promise.resolve({}), path: "GET.ts" },
  ]);
  expect(errorHandlerFromRouteFolder(root)).toBeUndefined();
});
