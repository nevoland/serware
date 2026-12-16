/**
 * Returns `true` if the `value` is a stream, that is an object with a `pipe` method.
 *
 * @param value The value to check.
 * @returns `true` if the `value` is a stream.
 */
export function isStream(value: unknown): value is NodeJS.ReadableStream {
  return (
    value != null &&
    typeof value === "object" &&
    "pipe" in value &&
    typeof value.pipe === "function"
  );
}
