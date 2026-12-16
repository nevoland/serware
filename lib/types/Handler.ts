import type { NextHandler } from "./NextHandler.ts";
import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Handles the `request` and returns its response, or a promise that resolves with it. It can get the response from the `next` handler.
 */
export type Handler = (
  request: Request,
  next: NextHandler,
) => Response | Promise<Response>;
