import { expect, test } from "vitest";

import type { RouteFile, RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { middlewareListFromRouteFile } from "./middlewareListFromRouteFile.ts";

test("returns the middlewares of the folders of a file, root first", () => {
  const root = createRouteTree(
    [
      "_middleware.ts",
      "{[locale]}/_middleware.ts",
      "{[locale]}/about/GET.ts",
    ].map((path) => ({ module: () => Promise.resolve({}), path })),
  );
  const locale = root.childrenList[0] as RouteFolder;
  const about = locale.childrenList[0] as RouteFolder;
  const file = about.childrenList[0] as RouteFile;
  expect(middlewareListFromRouteFile(file).map(({ path }) => path)).toEqual([
    "_middleware.ts",
    "{[locale]}/_middleware.ts",
  ]);
});
