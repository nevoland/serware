import type { Request, Response } from "../types.ts";

/**
 * Responds with the response of the request as it is, without passing the request on to the next handler.
 *
 * @param request The request.
 * @returns The response of the request.
 */
export async function stop(request: Request): Promise<Response> {
  return await request.respond();
}
