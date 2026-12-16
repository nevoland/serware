import type { Request } from "./Request.ts";
import type { Response } from "./Response.ts";

/**
 * Hands the `request` over to the next handler and returns its response, or a promise that resolves with it.
 */
export type NextHandler = (request: Request) => Response | Promise<Response>;
