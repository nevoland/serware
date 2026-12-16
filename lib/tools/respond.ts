import type { HeaderMap, RespondOptions, Response } from "../types.ts";

/**
 * Applies the `options` to the `response`: sets its status code, its headers, its body, and its character encoding.
 *
 * @param response The response to change.
 * @param options The changes to apply.
 * @returns The `response`.
 */
export function respond(
  response: Response,
  { status, statusCode = status, headers, body, charset }: RespondOptions,
) {
  if (statusCode != null) {
    response.statusCode = statusCode;
  }
  if (headers != null) {
    if (hasEntries(headers)) {
      for (const value of headers.entries()) {
        if (value[1] == null) {
          continue;
        }
        response.setHeader(value[0], value[1]);
      }
    } else {
      for (const name in headers) {
        const value = headers[name];
        if (value == null) {
          continue;
        }
        response.setHeader(name, value);
      }
    }
  }
  if (body != null) {
    response.body = body;
  }
  if (charset !== undefined) {
    response.charset = charset;
  }
  return response;
}

function hasEntries(
  headers: HeaderMap,
): headers is Extract<HeaderMap, { entries(): unknown }> {
  return typeof headers.entries === "function";
}
