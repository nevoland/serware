import type { Handler } from "../types.ts";

/**
 * Calls the handler of the request method, if any. Otherwise, passes the request on to the next handler.
 *
 * @param routes The handlers, by request method, such as `GET`.
 * @returns A handler.
 */
export function routeMethod(
  routes: Readonly<Record<string, Handler>>,
): Handler {
  return async function routeMethod(request, next) {
    const { method } = request;
    if (!(method in routes)) {
      return await next(request);
    }
    return await routes[method]!(request, next);
  };
}
