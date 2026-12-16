import { branch } from "./branch.ts";

export function exact(handler) {
  return branch((request) => !request.pathname, handler);
}
