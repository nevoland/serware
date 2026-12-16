import { URL } from "url";

import type { Handler } from "../types.ts";

/**
 * Calls the `handler` if the `pattern` matches the start of the URL path, with the values of its groups set in `request.matches` under the `groupNames`, and with `request.pathname` set to the rest of the URL path. Otherwise, passes the request on to the next handler.
 * The part of the URL path to match is `request.pathname`, which is set from the request URL if it is not set yet.
 *
 * @param pattern The regular expression to match.
 * @param groupNames The names of the groups of the `pattern`, in order.
 * @param handler The handler of the matching requests.
 * @returns A handler.
 */
export function matchUrl(
  pattern: RegExp,
  groupNames: readonly string[],
  handler: Handler,
): Handler {
  return function matchUrl(request, next) {
    if (!request.href) {
      const href = new URL(
        `http://${request.headers["host"] || "localhost"}${request.url}`,
      );
      request.href = href;
      request.pathname = href.pathname;
    }
    const pathname = request.pathname!;
    const match = pattern.exec(pathname);
    if (match == null || match.index !== 0) {
      return next(request);
    }
    if (request.matches == null) {
      request.matches = {};
    }
    const { matches } = request;
    const { length } = groupNames;
    for (let i = 0; i < length; i++) {
      const name = groupNames[i]!;
      matches[name] = match[i + 1];
    }
    request.pathname = pathname.slice(match[0].length);
    return handler(request, next);
  };
}
