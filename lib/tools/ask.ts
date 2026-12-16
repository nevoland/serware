import type { IncomingMessage } from "http";

import { MockRequest } from "../adapters/MockRequest.ts";
import { MockResponse } from "../adapters/MockResponse.ts";
import { MockSocket } from "../adapters/MockSocket.ts";
import { onRequest } from "../adapters/onRequest.ts";
import type { AskOptions, Handler } from "../types.ts";

/**
 * Sends a mock request made from the `options` to the `handler`, and resolves with its response once it is handled. Useful to test handlers.
 *
 * @param handler The handler of the request.
 * @param options The options of the mock request.
 * @returns A promise that resolves with the mock response, which `toString` method resolves with what was written to the socket.
 */
export async function ask(
  handler: Handler,
  options: AskOptions = {},
): Promise<MockResponse> {
  const answer = onRequest(handler);
  const { socket = new MockSocket() } = options;
  const request = new MockRequest(
    options,
    socket,
  ) as unknown as IncomingMessage;
  const response = new MockResponse(request);
  response.assignSocket(request.connection);
  return (await answer(request, response)) as MockResponse;
}
