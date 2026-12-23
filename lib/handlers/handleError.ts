import { Buffer } from "buffer";
import { STATUS_CODES } from "http";

import { isString } from "lodash-es";

import { pipe } from "../tools/pipe.ts";
import { respond } from "../tools/respond.ts";
import { toReadableStream } from "../tools/toReadableStream.ts";
import type {
  HandleErrorOptions,
  Handler,
  HeaderMap,
  Response,
} from "../types.ts";

const { byteLength, isBuffer } = Buffer;

/**
 * Responds to the errors that the next handlers throw. The response of the request is cleared of what the next handlers set on it, then its status code is set to the `status` or the `statusCode` property of the error, or to `500` if there is none, its headers to the `headers` property of the error, if any, and its body to the error message.
 * If the headers of the response are already sent, it is too late to respond to the error: the response is destroyed instead, which closes the connection.
 *
 * @param options The options.
 * @returns A handler.
 */
export function handleError({ callback }: HandleErrorOptions = {}): Handler {
  return async function handleError(request, next) {
    try {
      return await next(request);
    } catch (error) {
      // Responding with the response of the request lets the server carry on with the next requests of the connection
      // With options, the upgrade adapter creates a response that rejects the upgrade
      const response = request.respond({});
      if (response.headersSent) {
        if (callback) {
          await callback(error, request, response);
        }
        response.destroy();
        return response;
      }
      clearResponse(response);
      const thrownError = error as ThrownError;
      response.statusCode = thrownError.status ?? thrownError.statusCode ?? 500;
      response.body = response.statusCode ? thrownError.message : undefined;
      if (thrownError.headers != null) {
        respond(response, { headers: thrownError.headers });
      }
      if (callback) {
        await callback(error, request, response);
      }
      if (!response.headersSent) {
        const { statusCode, body = "", charset } = response;
        if (
          !response.hasHeader("Content-Length") &&
          (isString(body) || isBuffer(body))
        ) {
          response.setHeader(
            "Content-Length",
            byteLength(body, charset ?? undefined),
          );
        }
        response.writeHead(
          statusCode,
          response.statusMessage || STATUS_CODES[statusCode] || "",
        );
      }
      if (!response.writableEnded) {
        const { body, charset } = response;
        if (body != null) {
          const source = toReadableStream(body, charset);
          await pipe(source, response);
        }
        response.end();
      }
      return response;
    }
  };
}

/**
 * Properties of a thrown error that `handleError` reads, such as the ones of an `HTTPError`.
 */
type ThrownError = {
  headers?: HeaderMap;
  message?: string;
  status?: number;
  statusCode?: number;
};

/**
 * Clears what the handlers set on the `response`: its headers, its status message, and the properties that the handlers read to write it.
 *
 * @param response The response, which headers are not sent yet.
 */
function clearResponse(response: Response) {
  for (const name of response.getHeaderNames()) {
    response.removeHeader(name);
  }
  response.statusMessage = "";
  response.body = undefined;
  response.charset = undefined;
  response.compress = undefined;
  response.cookies = undefined;
  response.refreshSession = undefined;
  response.tube = undefined;
}
