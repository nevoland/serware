import type { RouteFile } from "../types/RouteFile.ts";
import { middlewareListFromRouteFolder } from "./middlewareListFromRouteFolder.ts";

/**
 * Returns the `_middleware` files that apply to the `file`: those of its folder and of the folders that hold it, from the root folder down.
 *
 * @param file The file of a route tree.
 * @returns The `_middleware` files, root first.
 */
export function middlewareListFromRouteFile(
  file: RouteFile,
): readonly RouteFile[] {
  return file.parent === undefined
    ? []
    : middlewareListFromRouteFolder(file.parent);
}
