import { parseCookie } from "cookie";

import type { Request } from "../types.ts";

/**
 * Returns the cookie values of the `request`, by cookie name. They are parsed from its `Cookie` header and set in `request.cookies` on the first call.
 *
 * @param request The request.
 * @returns The cookie values.
 */
export function getCookies(request: Request) {
  if (request.cookies == null) {
    request.cookies = parseCookie(request.headers["cookie"] || "");
  }
  return request.cookies;
}
