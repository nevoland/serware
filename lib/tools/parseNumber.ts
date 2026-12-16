/**
 * Returns the integer that the `value` starts with, in base 10.
 *
 * @param value The value to parse, such as a header value.
 * @returns The integer, or `null` if the `value` does not start with one.
 */
export function parseNumber(value: unknown) {
  const result = parseInt(String(value), 10);
  if (isNaN(result)) {
    return null;
  }
  return result;
}
