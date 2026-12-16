import type { HeaderValue } from "./HeaderValue.ts";

/**
 * Header values by header name, as a plain object or as an object with an `entries` method, such as a `Headers` or a `Map` instance.
 */
export type HeaderMap =
  | { readonly [name: string]: HeaderValue }
  | { entries(): Iterable<readonly [string, HeaderValue]> };
