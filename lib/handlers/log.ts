import type { Handler, LogOptions } from "../types.ts";

/**
 * Logs the requests, and their responses once the next handlers have responded.
 *
 * @param options The loggers.
 * @returns A handler.
 */
export function log<Payload>({
  request: logRequest,
  response: logResponse,
}: LogOptions<Payload>): Handler {
  return async function log(request, next) {
    const payload = logRequest ? await logRequest(request) : undefined;
    const response = await next(request);
    if (logResponse) {
      await logResponse(response, payload);
    }
    return response;
  };
}
