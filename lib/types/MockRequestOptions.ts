import type { IncomingHttpHeaders } from "http";

/**
 * Options of a `MockRequest`.
 */
export type MockRequestOptions = {
  /**
   * Body of the request. Defaults to `null`, for no body.
   */
  body?: string | Buffer | null;
  /**
   * Cookie values, by cookie name. They are read instead of the `Cookie` header.
   */
  cookies?: Record<string, string | undefined>;
  /**
   * Headers of the request, by header name in lower case. Defaults to no headers.
   */
  headers?: IncomingHttpHeaders;
  /**
   * Method of the request. Defaults to `"GET"`.
   */
  method?: string;
  /**
   * URL of the request. Defaults to `"/"`.
   */
  url?: string;
};
