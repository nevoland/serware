import type { IncomingHttpHeaders } from "http";
import { Readable } from "stream";

import type { MockRequestOptions } from "../types.ts";
import type { MockSocket } from "./MockSocket.ts";

/**
 * Readable stream that stands in for the incoming message of a Node HTTP server, to test handlers without a network connection.
 */
export class MockRequest extends Readable {
  aborted: boolean;
  body: string | Buffer | null;
  complete: boolean;
  connection: MockSocket | null;
  cookies: Record<string, string | undefined> | undefined;
  headers: IncomingHttpHeaders;
  httpVersion: string;
  httpVersionMajor: number;
  httpVersionMinor: number;
  method: string;
  rawHeaders: string[];
  rawTrailers: string[];
  socket: MockSocket | null;
  trailers: NodeJS.Dict<string>;
  url: string;

  constructor(
    {
      method = "GET",
      headers = {},
      url = "/",
      cookies,
      body = null,
    }: MockRequestOptions = {},
    socket: MockSocket | null = null,
  ) {
    super();
    this.aborted = false;
    this.complete = true;
    this.headers = headers;
    this.httpVersion = "1.1";
    this.httpVersionMajor = 1;
    this.httpVersionMinor = 1;
    this.method = method;
    this.rawHeaders = [];
    this.rawTrailers = [];
    this.socket = socket;
    this.connection = socket;
    this.trailers = {};
    this.url = url;
    // Custom properties
    this.cookies = cookies;
    this.body = body;
  }

  _read() {
    this.push(this.body);
    if (this.body != null) {
      this.push(null);
    }
  }

  destroy() {
    return this;
  }

  setTimeout(delay: number, callback?: () => void) {
    this.connection!.setTimeout(delay, callback);
    return this;
  }
}
