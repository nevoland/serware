import { pipe } from "../tools/pipe.ts";
import { toReadableStream } from "../tools/toReadableStream.ts";
import type { NextHandler, Request, Response } from "../types.ts";

/**
 * Writes the body of the response that the next handlers return, through `response.tube` if it is set, unless the response has already ended.
 *
 * @param request The request.
 * @param next The next handler.
 * @returns The response, once its body is written.
 */
export async function writeBody(
  request: Request,
  next: NextHandler,
): Promise<Response> {
  const response = await next(request);
  if (response.writableEnded) {
    // FIXME: Throw error?
    return response;
  }
  const { body, charset, tube } = response;
  if (body == null) {
    if (tube) {
      tube.end();
    }
    return response;
  }
  const source = toReadableStream(body, charset);
  await (tube ? pipe(source, tube, response) : pipe(source, response));
  return response;
}
