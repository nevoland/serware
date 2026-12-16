import { getAcceptedEncoding } from "../tools/getAcceptedEncoding.ts";
import type { NextHandler, Request, Response } from "../types.ts";

/**
 * Sets the `Content-Encoding` header of the response that the next handlers return to the preferred compression encoding that the client accepts, if `response.compress` is `true` and the header is not set yet.
 * If the client accepts no compression encoding, it sets `response.compress` to `false`.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response.
 */
export async function writeContentEncoding(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const acceptedEncoding = getAcceptedEncoding(
    request.headers["accept-encoding"],
  );
  const response = await next(request);
  if (response.headersSent) {
    return response;
  }
  if (
    acceptedEncoding &&
    !response.hasHeader("Content-Encoding") &&
    response.compress
  ) {
    response.setHeader("Content-Encoding", acceptedEncoding);
    return response;
  }
  if (response.compress) {
    response.compress = false;
  }
  return response;
}
