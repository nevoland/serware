import { parse } from "content-type";

import { parseBody } from "./parseBody.ts";
import { decompress } from "./decompress.ts";
import { parseNumber } from "./parseNumber.ts";
import { HTTPError } from "../errors/HTTPError.ts";

export async function parseBodyJson(request, limit) {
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
  } catch (error) {
    throw new HTTPError(400, "Invalid JSON");
  }
}
