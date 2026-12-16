import type { Request } from "../types.ts";

/**
 * Returns the value of the session of the `request` under `name`, or `defaultValue` if there is none.
 *
 * @param request The request.
 * @param name The name of the value.
 * @param defaultValue The value to return if the session has no value under `name`.
 * @returns The value.
 */
export function getSessionValue(
  request: Request,
  name: string,
  defaultValue?: unknown,
): unknown {
  if (!request.session) {
    return defaultValue;
  }
  const value = request.session[name];
  return value === undefined ? defaultValue : value;
}
