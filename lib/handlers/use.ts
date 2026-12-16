import type { ConnectMiddleware, Handler, Response } from "../types.ts";

/**
 * Adapts the `connect`-like `handler`, such as an Express middleware, to a handler.
 * The request is passed on to the next handler if the `handler` calls its `next` callback without error. Otherwise, it responds with the response of the request once the `handler` returns a value other than `undefined`, or once the promise it returns resolves.
 *
 * @param handler The `connect`-like handler.
 * @returns A handler.
 */
export function use(handler: ConnectMiddleware): Handler {
  return async function use(request, next) {
    return new Promise<Response>((resolve, reject) => {
      const response = request.respond();
      let done = false;
      const result = handler(request, response, (error) => {
        done = true;
        if (error) {
          reject(error);
          return;
        }
        resolve(next(request));
      });
      if (done) {
        return;
      }
      if (isPromiseLike(result)) {
        result.then(() => {
          if (!done) {
            resolve(response);
          }
        });
        return;
      }
      if (result !== undefined) {
        resolve(response);
      }
    });
  };
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return (
    value != null && typeof (value as PromiseLike<unknown>).then === "function"
  );
}
