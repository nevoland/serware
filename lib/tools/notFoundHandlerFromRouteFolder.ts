import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";

/**
 * Returns the nearest `_404` file of the `folder` and of the folders that hold it, from the `folder` up.
 *
 * @param folder The folder of a route tree.
 * @returns The nearest `_404` file, if any.
 */
export function notFoundHandlerFromRouteFolder(
  folder: RouteFolder,
): RouteFile | undefined {
  return (
    folder.handlerMap._404 ??
    (folder.parent && notFoundHandlerFromRouteFolder(folder.parent))
  );
}
