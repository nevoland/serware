import { createBrotliCompress, createGzip } from "zlib";

import { BROTLI, GZIP } from "../tools/getAcceptedEncoding.ts";
import { pipe } from "../tools/pipe.ts";
import { toReadableStream } from "../tools/toReadableStream.ts";
import type { NextHandler, Request, Response } from "../types.ts";

/**
 * Writes the body of the response that the next handlers return, through `response.tube` if it is set, unless the response has already ended.
 * If `response.compress` is `true`, the body is compressed with the encoding of the `Content-Encoding` header, if it is supported.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response, once its body is written.
 */
export async function writeCompressibleBody(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const response = await next(request);
  if (response.writableEnded) {
    // TODO: Throw error?
    return response;
  }
  const { body, charset, tube, compress } = response;
  if (body == null) {
    if (tube) {
      tube.end();
    }
    return response;
  }
  const source = toReadableStream(body, charset);
  switch (compress && response.getHeader("content-encoding")) {
    case GZIP:
      await (tube
        ? pipe(source, createGzip(), tube, response)
        : pipe(source, createGzip(), response));
      break;
    case BROTLI:
      await (tube
        ? pipe(source, createBrotliCompress(), tube, response)
        : pipe(source, createBrotliCompress(), response));
      break;
    default:
      await (tube ? pipe(source, tube, response) : pipe(source, response));
      break;
  }
  return response;
}
