import type { SerializeOptions } from "cookie";

import type { Session } from "./Session.ts";
import type { Store } from "./Store.ts";

/**
 * Options of the `session` handler.
 */
export type SessionOptions = {
  /**
   * `Domain` attribute of the session cookie.
   */
  domain?: string;
  /**
   * Returns a new session key. Defaults to 48 random bytes in hexadecimal.
   */
  generateKey?: () => string | Promise<string>;
  /**
   * Duration of the session cookie, in milliseconds. Defaults to seven days.
   */
  maxAge?: number;
  /**
   * Name of the session cookie, which holds the session key. Defaults to `"session"`.
   */
  name?: string;
  /**
   * `Path` attribute of the session cookie. Defaults to `"/"`.
   */
  path?: string;
  /**
   * `SameSite` attribute of the session cookie. Defaults to `"lax"`.
   */
  sameSite?: SerializeOptions["sameSite"];
  /**
   * If `true`, sets the `Secure` attribute of the session cookie.
   */
  secure?: boolean;
  /**
   * Store of the sessions, by session key.
   */
  store: Pick<Store<string, Session>, "delete" | "get" | "set">;
};
