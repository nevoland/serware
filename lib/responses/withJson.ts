import type { RespondOptions } from "../types.ts";
import { withContentType } from "./withContentType.ts";

const { JSON } = global;

/**
 * Returns the response `options` with the `body` serialized in JSON, and with the `Content-Type` header set to `application/json`.
 *
 * @param body The value to serialize in JSON.
 * @param options The other response options, if any.
 * @returns The response options, to pass to `request.respond`.
 */
export function withJson(
  body: unknown,
  options: RespondOptions | null = null,
): RespondOptions {
  return withContentType("application/json", JSON.stringify(body), options);
}
