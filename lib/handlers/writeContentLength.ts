import { Buffer } from "buffer";

import { isString } from "lodash-es";

import type { NextHandler, Request, Response } from "../types.ts";

const { byteLength, isBuffer } = Buffer;

/**
 * Sets the `Content-Length` header of the response that the next handlers return, if it is not set yet, the body is a string or a buffer, and it is not compressed. It is set to `0` if there is no body.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response.
 */
export async function writeContentLength(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const response = await next(request);
  if (response.headersSent) {
    return response;
  }
  const { body, charset, compress } = response;
  if (body == null) {
    response.setHeader("Content-Length", 0);
    return response;
  }
  if (
    !compress &&
    !response.hasHeader("Content-Length") &&
    (isString(body) || isBuffer(body))
  ) {
    response.setHeader(
      "Content-Length",
      byteLength(body, charset ?? undefined),
    );
  }
  return response;
}
