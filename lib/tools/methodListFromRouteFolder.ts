import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";
import { baseNameFromPath } from "./createRouteTree.ts";

/**
 * Returns the methods that the files of the `folder` answer, which are their names, without extension.
 *
 * @param folder The folder of a route tree.
 * @returns The methods, such as `["GET", "PUT"]`.
 */
export function methodListFromRouteFolder(
  folder: RouteFolder,
): readonly string[] {
  return folder.childrenList
    .filter((child): child is RouteFile => !("childrenList" in child))
    .map((file) => baseNameFromPath(file.path));
}
