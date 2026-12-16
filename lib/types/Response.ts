import type { ServerResponse } from "http";
import type { Duplex } from "stream";

import type { Body } from "./Body.ts";

/**
 * Response returned by the handlers: the server response of the Node HTTP server, with the properties that the handlers read to write it.
 */
export interface Response extends ServerResponse {
  /**
   * Body to write. Written by `writeBody` or `writeCompressibleBody`.
   */
  body?: Body;
  /**
   * Character encoding of the body, if it is a string. `null` stands for the default one, UTF-8.
   */
  charset?: BufferEncoding | null;
  /**
   * If `true`, `writeContentEncoding` sets the `Content-Encoding` header to an encoding that the client accepts, and `writeCompressibleBody` compresses the body with it.
   */
  compress?: boolean;
  /**
   * Values of the `Set-Cookie` header. Added by `setCookie` and written by `writeCookies`.
   */
  cookies?: string[];
  /**
   * If `true`, the `session` handler stores the session under a new key.
   */
  refreshSession?: boolean;
  /**
   * Stream through which the body is written. Set by `cache` to get a copy of the body.
   */
  tube?: Duplex;
}
