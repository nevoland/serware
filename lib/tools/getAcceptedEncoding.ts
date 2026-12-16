/**
 * Returns the preferred compression encoding among the ones that the `acceptEncoding` header value lists: `gzip`, then `br`.
 *
 * @param acceptEncoding The value of the `Accept-Encoding` header.
 * @returns The accepted encoding, or `undefined` if none is supported.
 */
export function getAcceptedEncoding(acceptEncoding?: string) {
  if (!acceptEncoding) {
    return undefined;
  }
  switch (true) {
    case GZIP_REGEXP.test(acceptEncoding):
      return GZIP;
    case BROTLI_REGEXP.test(acceptEncoding):
      return BROTLI;
    default:
      return undefined;
  }
}

export const GZIP = "gzip";
export const GZIP_REGEXP = /\bgzip\b/i;

export const BROTLI = "br";
export const BROTLI_REGEXP = /\bbr\b/i;
