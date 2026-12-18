import { STATUS_CODES } from "http";

import type { HeaderMap } from "../types.ts";

/**
 * Error with an HTTP status code, which `handleError` responds with.
 */
export class HTTPError extends Error {
  /**
   * Headers of the response to the error, such as `Allow` for a `405` status code or `WWW-Authenticate` for a `401` one.
   */
  headers?: HeaderMap;
  /**
   * Status code of the response to the error.
   */
  statusCode: number;
  /**
   * @param statusCode The status code of the response to the error.
   * @param message The message of the error, which `handleError` uses as the body of the response. Defaults to the standard message of the status code.
   * @param headers The headers of the response to the error, which `handleError` sets.
   */
  constructor(
    statusCode: number,
    message = STATUS_CODES[statusCode],
    headers?: HeaderMap,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.headers = headers;
  }
}
