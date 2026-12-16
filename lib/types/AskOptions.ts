import type { MockSocket } from "../adapters/MockSocket.ts";
import type { MockRequestOptions } from "./MockRequestOptions.ts";

/**
 * Options of `ask`: the options of the mock request, with the socket it comes from.
 */
export type AskOptions = MockRequestOptions & {
  /**
   * Socket the request comes from, to which the response is written. Defaults to a new `MockSocket`.
   */
  socket?: MockSocket;
};
