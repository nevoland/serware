import { type SerializeOptions, stringifySetCookie } from "cookie";

import type { Response } from "../types.ts";

/**
 * Adds a cookie to the `Set-Cookie` header values of the `response`, which `writeCookies` writes.
 *
 * @param response The response.
 * @param name The name of the cookie.
 * @param value The value of the cookie.
 * @param options The attributes of the cookie, and the options of its serialization.
 * @returns The `Set-Cookie` header value of the cookie.
 */
export function setCookie(
  response: Response,
  name: string,
  value: string,
  options?: SerializeOptions,
) {
  if (!response.cookies) {
    response.cookies = [];
  }
  const cookie = stringifySetCookie({ ...options, name, value }, options);
  response.cookies.push(cookie);
  return cookie;
}
