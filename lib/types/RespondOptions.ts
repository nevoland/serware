import type { Body } from "./Body.ts";
import type { HeaderMap } from "./HeaderMap.ts";

/**
 * Changes to apply to a response.
 */
export type RespondOptions = {
  /**
   * Body of the response.
   */
  body?: Body;
  /**
   * Character encoding of the body, if it is a string. `null` stands for the default one, UTF-8.
   */
  charset?: BufferEncoding | null;
  /**
   * Headers to set.
   */
  headers?: HeaderMap;
  /**
   * Status code, used if `statusCode` is not set.
   */
  status?: number;
  /**
   * Status code.
   */
  statusCode?: number;
};
