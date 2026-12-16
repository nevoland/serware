import type { Request } from "../types.ts";

/**
 * Clears the session of the `request`, so that the `session` handler deletes it.
 *
 * @param request The request.
 * @returns The `request`.
 */
export function clearSession(request: Request) {
  request.session = null;
  return request;
}
