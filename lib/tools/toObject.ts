import type { HeaderMap, HeaderValue } from "../types.ts";

/**
 * Returns the `headers` as a plain object. If they are not one already, such as a `Headers` or a `Map` instance, the headers with a `null` or `undefined` value are left out.
 *
 * @param headers The headers.
 * @returns The header values, by header name.
 */
export function toObject(
  headers: HeaderMap,
): Readonly<Record<string, HeaderValue>> {
  if (hasEntries(headers)) {
    const result: Record<string, HeaderValue> = {};
    for (const value of headers.entries()) {
      if (value[1] == null) {
        continue;
      }
      result[value[0]] = value[1];
    }
    return result;
  }
  return headers;
}

function hasEntries(
  headers: HeaderMap,
): headers is Extract<HeaderMap, { entries(): unknown }> {
  return typeof headers.entries === "function";
}
