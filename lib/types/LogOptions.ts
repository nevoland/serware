import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Options of the `log` handler.
 */
export type LogOptions<Payload> = {
  /**
   * Logs the `request`, and returns a value that is passed on to the `response` logger.
   */
  request?: (request: Request) => Payload | Promise<Payload>;
  /**
   * Logs the `response`, with the value returned by the `request` logger, if any.
   */
  response?: (response: Response, payload: Payload | undefined) => unknown;
};
