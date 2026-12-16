import type { IncomingMessage, ServerResponse } from "http";
import { finished } from "stream";

import { respond } from "../tools/respond.ts";
import type { Handler, Request, Response } from "../types.ts";

/**
 * Adapts the `handle` handler to the [`connect`](https://github.com/senchalabs/connect) middleware API, also used by Express.
 * When `handle` calls `next`, the next middleware handles the request, and `next` resolves with the response once that middleware finished it. The Serware handlers can then inspect the response, but not change it, as it is already sent.
 * Errors thrown by `handle` are passed to the next error middleware.
 *
 * @param handle The handler of the requests.
 * @returns A `connect` middleware.
 */
export function onUse(handle: Handler) {
  return async function serwareMiddleware(
    incomingMessage: IncomingMessage,
    response: ServerResponse,
    next: (error?: unknown) => void,
  ) {
    const request = incomingMessage as Request;
    request.respond = function respondToRequest(options) {
      if (options == null) {
        return response;
      }
      if ("respond" in options && options.respond != null) {
        // If request object is provided, return its response object
        return options.respond();
      }
      return respond(response, options);
    };
    let isPassedOn = false;
    try {
      const answer = await handle(request, () => {
        isPassedOn = true;
        return new Promise<Response>((resolve) => {
          finished(response, () => {
            resolve(response);
          });
          next();
        });
      });
      if (
        !answer.writableEnded &&
        answer.getHeader("Connection") !== "keep-alive"
      ) {
        answer.end();
      }
    } catch (error) {
      if (isPassedOn) {
        // The next middleware already handled the request
        throw error;
      }
      next(error);
    }
  };
}
