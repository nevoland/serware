import type { Body, RespondOptions } from "../types.ts";
import { withContentType } from "./withContentType.ts";

/**
 * Returns the response `options` with the HTML `body`, and with the `Content-Type` header set to `text/html`.
 *
 * @param body The HTML body of the response.
 * @param options The other response options, if any.
 * @returns The response options, to pass to `request.respond`.
 */
export function withHtml(
  body: Body,
  options: RespondOptions | null = null,
): RespondOptions {
  return withContentType("text/html", body, options);
}
