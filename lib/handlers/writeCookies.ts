import type { NextHandler, Request, Response } from "../types.ts";

/**
 * Sets the `Set-Cookie` header of the response that the next handlers return to the cookies that `setCookie` added to it, if any.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response.
 */
export async function writeCookies(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const response = await next(request);
  if (response.headersSent) {
    return response;
  }
  const { cookies } = response;
  if (!cookies) {
    return response;
  }
  response.setHeader("Set-Cookie", cookies);
  return response;
}
