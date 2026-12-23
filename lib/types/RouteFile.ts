import type { RouteNode } from "./RouteNode.ts";

/**
 * File of a route tree made by `createRouteTree`.
 */
export type RouteFile = RouteNode & {
  /**
   * Imports the module of the file.
   */
  module: () => Promise<unknown>;
};
