import { getCookies } from "../tools/getCookies.ts";
import { getNow } from "../tools/getNow.ts";
import { randomBytes } from "../tools/randomBytes.ts";
import { setCookie } from "../tools/setCookie.ts";
import type { Handler, SessionOptions } from "../types.ts";

/**
 * Loads the session that the key of the session cookie designates into `request.session`, or sets it to `null` if there is none.
 * Once the next handlers have responded, it stores the session if it changed, under a new key if there is none or if `response.refreshSession` is `true`. Setting `request.session` to `null` deletes the session.
 *
 * @param options The options.
 * @returns A handler.
 */
export function session({
  store,
  name = "session",
  maxAge = 7 * DAYS,
  secure,
  sameSite = "lax",
  domain,
  path = "/",
  generateKey = defaultGenerateKey,
}: SessionOptions): Handler {
  return async function session(request, next) {
    const cookies = getCookies(request);
    let key = cookies[name];
    const session = key ? await store.get(key) : null;
    if (key && session == null) {
      key = undefined;
    }
    request.session = session;
    const response = await next(request);
    if (request.session) {
      if (response.refreshSession && key) {
        await store.delete(key);
        key = undefined;
      }
      if (!key) {
        key = await generateKey();
        setCookie(response, name, key, {
          domain,
          expires: new Date(getNow() + maxAge),
          httpOnly: true,
          maxAge: (maxAge / 1000) | 0,
          path,
          sameSite,
          secure,
        });
      }
      if (response.refreshSession || request.session !== session) {
        await store.set(key, request.session);
      }
      return response;
    }
    if (key) {
      setCookie(response, name, "", {
        domain,
        expires: new Date(0),
        httpOnly: true,
        maxAge: 0,
        path,
        sameSite,
        secure,
      });
      await store.delete(key);
    }
    return response;
  };
}

const DAYS = 24 * 60 * 60 * 1000;

async function defaultGenerateKey() {
  return (await randomBytes(48)).toString("hex");
}
