import { withContentType } from "./withContentType.ts";

export function withText(body, options = null) {
  return withContentType("text/plain", body, options);
}
