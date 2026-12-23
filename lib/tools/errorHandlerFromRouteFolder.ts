import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";

/**
 * Returns the nearest `_error` file of the `folder` and of the folders that hold it, from the `folder` up. The next one up is that of the parent of the folder of the returned file.
 *
 * @param folder The folder of a route tree.
 * @returns The nearest `_error` file, if any.
 */
export function errorHandlerFromRouteFolder(
  folder: RouteFolder,
): RouteFile | undefined {
  return (
    folder.handlerMap._error ??
    (folder.parent && errorHandlerFromRouteFolder(folder.parent))
  );
}
