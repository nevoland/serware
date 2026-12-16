import { STATUS_CODES } from "http";

import type { NextHandler, Request, Response } from "../types.ts";

/**
 * Writes the status line and the headers of the response that the next handlers return, unless they are already sent. The status code defaults to `200`.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response.
 */
export async function writeHeaders(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const response = await next(request);
  if (response.headersSent) {
    // TODO: Raise error?
    return response;
  }
  const statusCode = response.statusCode || 200;
  response.writeHead(
    statusCode,
    response.statusMessage || STATUS_CODES[statusCode] || "",
  );
  return response;
}
