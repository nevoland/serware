import { toObject } from "../tools/toObject.ts";
import type { Body, RespondOptions } from "../types.ts";

/**
 * Returns the response `options` with the `body`, and with the `Content-Type` header set to `contentType`.
 *
 * @param contentType The value of the `Content-Type` header.
 * @param body The body of the response.
 * @param options The other response options, if any.
 * @returns The response options, to pass to `request.respond`.
 */
export function withContentType(
  contentType: string,
  body?: Body,
  options: RespondOptions | null = null,
): RespondOptions {
  return {
    ...options,
    body,
    headers: {
      ...(options?.headers != null ? toObject(options.headers) : null),
      "Content-Type": contentType,
    },
  };
}
