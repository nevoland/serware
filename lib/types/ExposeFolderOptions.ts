import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Options of the `exposeFolder` handler.
 */
export type ExposeFolderOptions = {
  /**
   * Content types of the files to look for a compressed version of, such as `file.json.gzip` for `file.json`, in the encodings that the client accepts. Defaults to `COMPRESSIBLE_CONTENT_TYPES`.
   */
  compressibleContentTypes?: Readonly<Record<string, boolean>>;
  /**
   * Returns the content type of the file at `path`, or `false` if it is unknown. Defaults to `lookup` of `mime-types`.
   */
  getContentType?: (path: string) => string | false;
  /**
   * Returns the response to a request of the folder at `path`. Requests of folders are passed on to the next handler if it is not set.
   */
  index?: (path: string, request: Request) => Response | Promise<Response>;
  /**
   * Returns `true` if the file at `path` never changes, so that clients can cache it for `maxAge` seconds. Defaults to always returning `false`.
   */
  isImmutable?: (path: string) => boolean;
  /**
   * If `true`, which is the default, sets the `Last-Modified` header of the files that are not immutable, and responds with a `304 Not Modified` status if the file did not change since the date of the `If-Modified-Since` header. Otherwise, tells the clients not to store them.
   */
  lastModified?: boolean;
  /**
   * Duration, in seconds, during which clients can cache immutable files. Defaults to one year.
   */
  maxAge?: number;
  /**
   * Path of the folder.
   */
  path: string;
};
