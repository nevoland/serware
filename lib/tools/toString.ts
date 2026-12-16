import { Buffer } from "buffer";

import { isString } from "lodash-es";

import { isStream } from "./isStream.ts";

const { isBuffer } = Buffer;

/**
 * Resolves with the `value` as a string: the `value` itself if it is a string, or the content of the buffer or the stream that it is, decoded with the `charset`.
 *
 * @param value The value to convert.
 * @param charset The character encoding of the buffer or the stream. Defaults to `utf8`.
 * @returns A promise that resolves with the string, or with `undefined` if the `value` is not a string, a buffer, or a stream.
 */
export async function toString(
  value: unknown,
  charset: BufferEncoding = "utf8",
): Promise<string | undefined> {
  if (isString(value)) {
    return value;
  }
  if (isBuffer(value)) {
    return value.toString(charset);
  }
  if (isStream(value)) {
    const bufferList: Buffer[] = [];
    return new Promise<string>((resolve, reject) => {
      value
        .on("data", (data) => bufferList.push(Buffer.from(data)))
        .on("error", (error) => reject(error))
        .on("end", () => resolve(Buffer.concat(bufferList).toString(charset)));
    });
  }
}
