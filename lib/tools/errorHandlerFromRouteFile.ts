import type { RouteFile } from "../types/RouteFile.ts";
import { errorHandlerFromRouteFolder } from "./errorHandlerFromRouteFolder.ts";

/**
 * Returns the nearest `_error` file that applies to the `file`, from its folder up.
 *
 * @param file The file of a route tree.
 * @returns The nearest `_error` file, if any.
 */
export function errorHandlerFromRouteFile(
  file: RouteFile,
): RouteFile | undefined {
  return file.parent && errorHandlerFromRouteFolder(file.parent);
}
