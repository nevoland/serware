import type { IncomingMessage, ServerResponse } from "http";

import { respond } from "../tools/respond.ts";
import type { Handler, Request, Response } from "../types.ts";

/**
 * Adapts the `handle` handler to a listener of the `request` event of a Node HTTP server.
 * The response ends once the handler resolves, unless its `Connection` header is `keep-alive`.
 *
 * @param handle The handler of the requests.
 * @returns A listener of the `request` event.
 */
export function onRequest(handle: Handler) {
  return async function listener(
    incomingMessage: IncomingMessage,
    response: ServerResponse,
  ): Promise<Response> {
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
    const answer = await handle(request, request.respond);
    if (
      !answer.writableEnded &&
      answer.getHeader("Connection") !== "keep-alive"
    ) {
      answer.end();
    }
    return answer;
  };
}
