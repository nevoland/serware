import { parseCookie } from "cookie";

export function getCookies(request) {
  if (request.cookies == null) {
    request.cookies = parseCookie(request.headers["cookie"] || "");
  }
  return request.cookies;
}
