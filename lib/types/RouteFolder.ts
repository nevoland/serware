import type { RouteFile } from "./RouteFile.ts";
import type { RouteNode } from "./RouteNode.ts";

/**
 * Folder of a route tree made by `createRouteTree`.
 */
export type RouteFolder = RouteNode & {
  /**
   * Subfolders and files that match segments of URL paths, sorted by precedence.
   */
  childrenList: readonly (RouteFile | RouteFolder)[];
  /**
   * Files that apply to the folder and its subfolders, by name without extension: `_middleware`, `_error` and `_404`.
   */
  handlerMap: Readonly<Record<string, RouteFile>>;
};
