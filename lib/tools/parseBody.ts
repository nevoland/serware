// Adapted from `raw-body` by Jonathan Ong & Douglas Christopher Wilson

import { Buffer } from "buffer";
import type { Readable } from "stream";

import iconvLite from "iconv-lite";

import { HTTPError } from "../errors/HTTPError.ts";

const { getDecoder: baseGetDecoder } = iconvLite;

/**
 * Reads the whole content of the `request` stream, and resolves with it as a string decoded with the `encoding`, or as a buffer if the `encoding` is `null` or empty.
 *
 * @param request The stream to read, such as a request.
 * @param encoding The character encoding of the content. Defaults to `utf8`.
 * @param contentLength The expected length of the content, in bytes, if known.
 * @param limit The maximum length of the content, in bytes, if any.
 * @returns A promise that resolves with the content.
 * @throws An `HTTPError` with the `413` status code if the content is longer than the `limit`, with the `400` status code if its length differs from the `contentLength` or if the request is aborted, or with the `415` status code if the `encoding` is not supported.
 */
export function parseBody(
  request: Readable,
  encoding: null | "",
  contentLength?: number | null,
  limit?: number | null,
): Promise<Buffer>;
export function parseBody(
  request: Readable,
  encoding?: string,
  contentLength?: number | null,
  limit?: number | null,
): Promise<string>;
export function parseBody(
  request: Readable,
  encoding?: string | null,
  contentLength?: number | null,
  limit?: number | null,
): Promise<string | Buffer>;
export function parseBody(
  request: Readable,
  encoding: string | null = "utf8",
  contentLength: number | null = null,
  limit: number | null = null,
): Promise<string | Buffer> {
  return new Promise((resolve, reject) => {
    readStream(request, encoding, contentLength, limit, resolve, reject);
  });
}

/**
 * Internal properties of a readable stream that tell whether it decodes its content.
 */
type ReadableInternals = Readable & {
  _decoder?: unknown;
  _readableState?: { decoder?: unknown; encoding?: unknown };
};

const ICONV_ENCODING_MESSAGE_REGEXP = /^Encoding not recognized: /;

function getDecoder(encoding: string | null) {
  if (!encoding) {
    return null;
  }
  try {
    return baseGetDecoder(encoding);
  } catch (error) {
    if (!ICONV_ENCODING_MESSAGE_REGEXP.test((error as Error).message)) {
      throw error;
    }
    throw new HTTPError(415, `Specified encoding is unsupported: ${encoding}`);
  }
}

function readStream(
  request: Readable,
  encoding: string | null,
  contentLength: number | null,
  limit: number | null,
  resolve: (content: string | Buffer) => void,
  reject: (error: unknown) => void,
) {
  let complete = false;
  let sync = true;

  if (limit != null && contentLength != null && contentLength > limit) {
    done(
      new HTTPError(
        413,
        `Request entity too large: got ${contentLength} while limit is ${limit}`,
      ),
    );
  }
  const internals = request as ReadableInternals;
  const state = internals._readableState;
  if (internals._decoder || (state && (state.encoding || state.decoder))) {
    done(new HTTPError(500, "Stream encoding should not be set"));
  }

  let received = 0;
  let decoder: ReturnType<typeof getDecoder>;
  try {
    decoder = getDecoder(encoding);
  } catch (error) {
    return done(error);
  }

  let buffer: string | Buffer[] | null = decoder ? "" : [];
  request.on("aborted", onAborted);
  request.on("close", cleanup);
  request.on("data", onData);
  request.on("end", onEnd);
  request.on("error", onEnd);

  sync = false;

  function done(error: unknown, buffer?: string | Buffer) {
    complete = true;
    if (sync) {
      process.nextTick(invokeCallback);
    } else {
      invokeCallback();
    }
    function invokeCallback() {
      cleanup();
      if (error) {
        request.unpipe().pause();
        reject(error);
        return;
      }
      resolve(buffer!);
    }
  }

  function onAborted() {
    if (complete) {
      return;
    }
    done(new HTTPError(400, "Request aborted"));
  }

  function onData(chunk: Buffer) {
    if (complete) {
      return;
    }
    received += chunk.length;
    if (limit != null && received > limit) {
      done(
        new HTTPError(
          413,
          `Request entity too large: got ${received} while limit is ${limit}`,
        ),
      );
    } else if (decoder) {
      buffer = (buffer as string) + decoder.write(chunk);
    } else {
      (buffer as Buffer[]).push(chunk);
    }
  }

  function onEnd(error?: unknown) {
    if (complete) {
      return;
    }
    if (error) {
      return done(error);
    }
    if (contentLength != null && received !== contentLength) {
      return done(
        new HTTPError(
          400,
          `Request size did not match content length: got ${received} while expected ${contentLength}`,
        ),
      );
    }
    const string = decoder
      ? (buffer as string) + (decoder.end() || "")
      : Buffer.concat(buffer as Buffer[]);
    done(null, string);
  }

  function cleanup() {
    buffer = null;
    request.removeListener("aborted", onAborted);
    request.removeListener("data", onData);
    request.removeListener("end", onEnd);
    request.removeListener("error", onEnd);
    request.removeListener("close", cleanup);
  }
}
