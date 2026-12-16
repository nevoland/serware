import { URL } from "url";

import type { Request } from "../types.ts";

/**
 * Sets the parsed URL of the `request` in `request.href`, and its path in `request.pathname`, unless `request.href` is already set.
 *
 * @param request The request.
 * @param secure If `true`, the protocol of the URL is `https`. Defaults to `false`.
 * @param host The host of the URL if the request has no `Host` header. Defaults to `localhost`.
 * @returns The parsed URL.
 */
export function setHref(request: Request, secure = false, host = "localhost") {
  if (request.href) {
    return request.href;
  }
  const href = new URL(
    `http${secure ? "s" : ""}://${request.headers["host"] || host}${
      request.url
    }`,
  );
  request.href = href;
  request.pathname = href.pathname;
  return href;
}
