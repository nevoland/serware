/**
 * Module of a route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions, such as `{ path: "routes/api/GET.ts", module: () => import("./routes/api/GET.ts") }`.
 */
export type RouteEntry = {
  /**
   * Imports the module.
   */
  module: () => Promise<unknown>;
  /**
   * Path of the module file, with its extension, such as `routes/api/GET.ts`.
   */
  path: string;
};
