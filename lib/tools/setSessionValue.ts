import { omit } from "lodash-es";

import type { Request } from "../types.ts";

/**
 * Sets the value of the session of the `request` under `name`, and creates the session if there is none. Setting it to `undefined` removes it.
 * The session is replaced rather than changed, so that the `session` handler stores it.
 *
 * @param request The request.
 * @param name The name of the value.
 * @param value The value to set.
 * @returns The `value`.
 */
export function setSessionValue<Value>(
  request: Request,
  name: string,
  value: Value,
): Value | undefined {
  if (!request.session) {
    request.session = {};
  }
  if (request.session[name] === value) {
    return value;
  }
  if (value === undefined) {
    request.session = omit(request.session, name);
    return;
  }
  request.session = { ...request.session, [name]: value };
  return value;
}
