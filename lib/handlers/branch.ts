import type { Handler, NextHandler, Request } from "../types.ts";

/**
 * Calls the `left` handler if `condition` returns `true` for the request, or the `right` handler otherwise.
 *
 * @param condition Returns, or resolves with, `true` if the `left` handler handles the request.
 * @param left The handler of the requests that meet the `condition`.
 * @param right The handler of the other requests. Defaults to passing them on to the next handler.
 * @returns A handler.
 */
export function branch(
  condition: (request: Request) => boolean | Promise<boolean>,
  left: Handler,
  right: Handler = identity,
): Handler {
  return async function branch(request, next) {
    return await ((await condition(request)) ? left : right)(request, next);
  };
}

function identity(request: Request, next: NextHandler) {
  return next(request);
}
