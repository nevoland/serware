import type { Request } from "./Request.ts";
import type { RespondOptions } from "./RespondOptions.ts";
import type { Response } from "./Response.ts";

/**
 * Returns the response of the request, after applying the `options`, if any.
 * Provided with a request instead, it returns the response of that request: this lets it be the `next` handler that ends a chain of handlers.
 */
export type Respond = (options?: RespondOptions | Request | null) => Response;
