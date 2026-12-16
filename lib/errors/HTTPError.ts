import { STATUS_CODES } from "http";

/**
 * Error with an HTTP status code, which `handleError` responds with.
 */
export class HTTPError extends Error {
  /**
   * Status code of the response to the error.
   */
  statusCode: number;
  /**
   * @param statusCode The status code of the response to the error.
   * @param message The message of the error, which `handleError` uses as the body of the response. Defaults to the standard message of the status code.
   */
  constructor(statusCode: number, message = STATUS_CODES[statusCode]) {
    super(message);
    this.statusCode = statusCode;
  }
}
