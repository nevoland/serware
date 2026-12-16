import { withContentType } from "./withContentType.ts";

export function withHtml(body, options = null) {
  return withContentType("text/html", body, options);
}
