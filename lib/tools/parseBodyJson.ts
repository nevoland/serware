import { parse } from "content-type";

import { HTTPError } from "../errors/HTTPError.ts";
import type { Request } from "../types.ts";
import { decompress } from "./decompress.ts";
import { parseBody } from "./parseBody.ts";
import { parseNumber } from "./parseNumber.ts";

/**
 * Reads the JSON content of the `request`, decompressed according to its `Content-Encoding` header and decoded with the character encoding of its `Content-Type` header, and resolves with its parsed value.
 *
 * @param request The request.
 * @param limit The maximum length of the content, in bytes, if any.
 * @returns A promise that resolves with the parsed value.
 * @throws An `HTTPError` with the `400` status code if the content is not valid JSON, or the errors that `decompress` and `parseBody` throw.
 */
export async function parseBodyJson(
  request: Request,
  limit?: number | null,
): Promise<unknown> {
  const contentLength = parseNumber(request.headers["content-length"]);
  const encoding = request.headers["content-encoding"];
  const contentType = request.headers["content-type"];
  const charset = contentType
    ? parse(contentType).parameters.charset
    : undefined;
  const string = await parseBody(
    decompress(request, encoding),
    charset,
    contentLength,
    limit,
  );
  try {
    return JSON.parse(string);
  } catch {
    throw new HTTPError(400, "Invalid JSON");
  }
}
