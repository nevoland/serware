import { expect, test } from "vitest";

import type { RouteFile, RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { errorHandlerFromRouteFile } from "./errorHandlerFromRouteFile.ts";

test("returns the nearest error handler of the folders of a file", () => {
  const root = createRouteTree(
    ["_error.ts", "GET.ts", "api/users/GET.ts", "api/_error.ts"].map(
      (path) => ({ module: () => Promise.resolve({}), path }),
    ),
  );
  const file = root.childrenList[0] as RouteFile;
  const api = root.childrenList[1] as RouteFolder;
  const users = api.childrenList[0] as RouteFolder;
  expect(errorHandlerFromRouteFile(file)?.path).toBe("_error.ts");
  expect(
    errorHandlerFromRouteFile(users.childrenList[0] as RouteFile)?.path,
  ).toBe("api/_error.ts");
});
