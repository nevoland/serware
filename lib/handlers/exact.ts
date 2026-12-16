import type { Handler } from "../types.ts";
import { branch } from "./branch.ts";

/**
 * Calls the `handler` only if the URL path is fully routed, that is if `request.pathname` is empty. Otherwise, passes the request on to the next handler.
 *
 * @param handler The handler of the exact URL.
 * @returns A handler.
 */
export function exact(handler: Handler) {
  return branch((request) => !request.pathname, handler);
}
