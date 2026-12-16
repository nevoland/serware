import type { Handler, Request, Response } from "../types.ts";

/* eslint-disable func-names, prefer-arrow-callback */
/**
 * Combines the `handlers` into a handler that calls them in order: each handler gets a `next` handler that calls the following one, and the last one gets the `next` handler of the combined handler.
 *
 * @param handlers The handlers to combine.
 * @returns A handler.
 */
export function combine(...handlers: Handler[]): Handler {
  return function (request, next) {
    function dispatch(
      request: Request,
      index: number,
    ): Response | Promise<Response> {
      const handler = handlers[index];
      if (!handler) {
        return next(request);
      }
      const result = handler(request, function (request) {
        return dispatch(request, index + 1);
      });
      if (result == null) {
        throw new Error("Handler did not return response");
      }
      return result;
    }
    return dispatch(request, 0);
  };
}
