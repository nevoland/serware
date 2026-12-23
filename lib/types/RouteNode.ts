import type { RouteFolder } from "./RouteFolder.ts";

/**
 * Folder or file of a route tree made by `createRouteTree`.
 */
export type RouteNode = {
  /**
   * Tests a decoded segment of a URL path, with a named group per parameter, such as `/^about$/su` or `/^(?<slug>.+)_preview\.html$/su`.
   */
  match: RegExp;
  /**
   * Folder that holds the node. The root folder has none.
   */
  parent: RouteFolder | undefined;
  /**
   * Path of the node from the root folder, without groups, such as `api/users` or `api/users/GET.ts`. The path of the root folder is empty.
   */
  path: string;
};
