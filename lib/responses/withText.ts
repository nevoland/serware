import type { Body, RespondOptions } from "../types.ts";
import { withContentType } from "./withContentType.ts";

/**
 * Returns the response `options` with the plain text `body`, and with the `Content-Type` header set to `text/plain`.
 *
 * @param body The plain text body of the response.
 * @param options The other response options, if any.
 * @returns The response options, to pass to `request.respond`.
 */
export function withText(
  body: Body,
  options: RespondOptions | null = null,
): RespondOptions {
  return withContentType("text/plain", body, options);
}
