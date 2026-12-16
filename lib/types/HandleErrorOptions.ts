import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Options of the `handleError` handler.
 */
export type HandleErrorOptions = {
  /**
   * Called with the thrown `error`, the `request`, and the `response` to the error, before it is written. It can change the response.
   * It is also called if the headers of the response are already sent, before the response is destroyed.
   */
  callback?: (error: unknown, request: Request, response: Response) => unknown;
};
