import { orderBy, toPairs } from "lodash-es";

import { setHref } from "../tools/setHref.ts";
import type { Handler } from "../types.ts";

/**
 * Calls the handler of the longest route that the URL path starts with, if any, with `request.pathname` set to the rest of the URL path. Otherwise, passes the request on to the next handler.
 * The part of the URL path to route is `request.pathname`, which is set from the request URL if it is not set yet.
 *
 * @param routes The handlers, by route, such as `/users`.
 * @returns A handler.
 */
export function routeUrl(routes: Readonly<Record<string, Handler>>): Handler {
  const orderedRoutes = orderBy(toPairs(routes), ["0.length"], ["desc"]);
  return async function routeUrl(request, next) {
    if (!request.href) {
      setHref(request);
    }
    const pathname = request.pathname!;
    const { length } = orderedRoutes;
    const { length: pathnameLength } = pathname;
    for (let i = 0; i < length; i++) {
      const route = orderedRoutes[i]!;
      const pattern = route[0];
      const handler = route[1];
      if (pattern.length > pathnameLength) {
        continue;
      }
      if (pattern === pathname || pathname.startsWith(pattern)) {
        request.pathname = pathname.slice(pattern.length);
        return await handler(request, (request) => {
          request.pathname = pathname;
          return next(request);
        });
      }
    }
    return await next(request);
  };
}
