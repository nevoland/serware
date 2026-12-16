import { reduce, split } from "lodash-es";

import { getAcceptedEncoding } from "./getAcceptedEncoding.ts";

/**
 * Returns the supported compression encodings that the `acceptEncoding` header value lists, in order.
 *
 * @param acceptEncoding The value of the `Accept-Encoding` header.
 * @returns The accepted encodings.
 */
export function getAcceptedEncodingList(acceptEncoding?: string) {
  return reduce(
    split(acceptEncoding, ","),
    (result: string[], encoding) => {
      const acceptedEncoding = getAcceptedEncoding(encoding);
      if (acceptedEncoding != null) {
        result.push(acceptedEncoding);
      }
      return result;
    },
    [],
  );
}
