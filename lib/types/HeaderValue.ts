/**
 * Value of a header. Headers with a `null` or `undefined` value are ignored.
 */
export type HeaderValue =
  | number
  | string
  | readonly string[]
  | null
  | undefined;
