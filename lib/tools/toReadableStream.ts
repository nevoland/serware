import { Buffer } from "buffer";
import { Readable } from "stream";

import type { Body } from "../types.ts";
import { isStream } from "./isStream.ts";

const { isBuffer } = Buffer;

/**
 * Returns a readable stream of the `value`: the `value` itself if it is a stream, or a stream of the buffer, the string, or the chunks of the iterable that it is.
 *
 * @param value The body to stream.
 * @param charset The character encoding of the strings. `null` or `undefined` stand for the default one, UTF-8.
 * @returns The readable stream.
 */
export function toReadableStream(
  value: Body,
  charset?: BufferEncoding | null,
): NodeJS.ReadableStream {
  if (isStream(value)) {
    return value;
  }
  if (isBuffer(value)) {
    return new Readable({
      read() {
        this.push(value);
        this.push(null);
      },
    });
  }
  return Readable.from(value, {
    encoding: charset ?? undefined,
    objectMode: false,
  });
}
