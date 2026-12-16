import type { Readable } from "stream";
import { type ZlibOptions, createUnzip } from "zlib";

import { toLower } from "lodash-es";

import { HTTPError } from "../errors/HTTPError.ts";

/**
 * Returns a stream of the decompressed content of the `stream`, according to its content `encoding`.
 *
 * @param stream The stream to decompress, such as a request.
 * @param encoding The content encoding of the `stream`, such as the value of the `Content-Encoding` header. Defaults to `identity`, for which the `stream` is returned as it is.
 * @param options The options of the decompression.
 * @returns The stream of the decompressed content.
 * @throws An `HTTPError` with the `415` status code if the `encoding` is not supported.
 */
export function decompress(
  stream: Readable,
  encoding = "identity",
  options?: ZlibOptions,
): Readable {
  switch (toLower(encoding)) {
    case "gzip":
    case "deflate":
      break;
    case "identity":
      return stream;
    default:
      throw new HTTPError(415, `Unsupported Content-Encoding: ${encoding}`);
  }
  return stream.pipe(createUnzip(options));
}
