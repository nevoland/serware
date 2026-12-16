import { toObject } from "../tools/toObject.ts";

export function withContentType(contentType, body, options = null) {
  return {
    ...options,
    headers: {
      ...(options?.headers != null ? toObject(options.headers) : null),
      "Content-Type": contentType,
    },
    body,
  };
}
