import type { Request } from "../types.ts";
import { BROTLI, GZIP } from "./getAcceptedEncoding.ts";

/**
 * Returns `true` if the `Accept-Encoding` header of the `request` lists a supported compression encoding.
 *
 * @param request The request.
 * @returns `true` if the response can be compressed.
 */
export function isCompressible(request: Request) {
  const acceptEncoding = request.headers["accept-encoding"];
  return acceptEncoding != null && REGEXP.test(acceptEncoding);
}

const REGEXP = new RegExp(`\\b(?:${GZIP}|${BROTLI})\\b`, "i");
