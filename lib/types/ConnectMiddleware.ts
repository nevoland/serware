import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Middleware of the [`connect`](https://github.com/senchalabs/connect) API, also used by Express. It handles the `request` by writing the `response`, or calls `next` to pass it on, with an error if it failed.
 */
export type ConnectMiddleware = (
  request: Request,
  response: Response,
  next: (error?: unknown) => void,
) => unknown;
