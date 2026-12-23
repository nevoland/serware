import type { RouteFile } from "./RouteFile.ts";
import type { RouteFolder } from "./RouteFolder.ts";
import type { RouteParamMap } from "./RouteParamMap.ts";

/**
 * Result of `matchRoute`: the file that answers a URL path, or the folders that explain why none does.
 */
export type RouteMatch =
  | {
      /**
       * File that answers the URL path.
       */
      file: RouteFile;
      /**
       * Values of the parameters of the path of the file.
       */
      paramMap: RouteParamMap;
      /**
       * A file answers the URL path.
       */
      status: 200;
    }
  | {
      /**
       * Folders that explain the status:
       * - `400`: the root folder;
       * - `404`: the deepest folders that the URL path reaches, in the order of the walk, without those that hold another one;
       * - `405`: the folders of the route that owns the URL path, that one first.
       */
      folderList: readonly RouteFolder[];
      /**
       * Values of the parameters of the path of the first folder.
       */
      paramMap: RouteParamMap;
      /**
       * Why no file answers the URL path: `400` when a segment is not valid percent-encoding, `404` when no route covers the URL path, and `405` when the route that owns the URL path lacks the method.
       */
      status: 400 | 404 | 405;
    };
