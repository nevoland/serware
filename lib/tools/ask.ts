import { onRequest } from "../adapters/onRequest.ts";
import { MockRequest } from "../adapters/MockRequest.ts";
import { MockSocket } from "../adapters/MockSocket.ts";
import { MockResponse } from "../adapters/MockResponse.ts";

export async function ask(handler, options = {}) {
  const answer = onRequest(handler);
  const { socket = new MockSocket() } = options;
  const request = new MockRequest(options, socket);
  const response = new MockResponse(request);
  response.assignSocket(request.connection);
  return await answer(request, response);
}
