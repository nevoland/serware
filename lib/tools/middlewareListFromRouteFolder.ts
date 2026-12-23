import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";

/**
 * Returns the `_middleware` files of the `folder` and of the folders that hold it, from the root folder down.
 *
 * @param folder The folder of a route tree.
 * @returns The `_middleware` files, root first.
 */
export function middlewareListFromRouteFolder(
  folder: RouteFolder,
): readonly RouteFile[] {
  const middlewareList =
    folder.parent === undefined
      ? []
      : middlewareListFromRouteFolder(folder.parent);
  const middleware = folder.handlerMap._middleware;
  return middleware === undefined
    ? middlewareList
    : [...middlewareList, middleware];
}
