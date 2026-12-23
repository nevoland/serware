import type { IncomingMessage } from "http";
import type { Duplex } from "stream";
import type { URL } from "url";

import type { Respond } from "./Respond.ts";
import type { RouteParamMap } from "./RouteParamMap.ts";
import type { Session } from "./Session.ts";

/**
 * Request handled by the handlers: the incoming message of the Node HTTP server, with the properties that the adapters and the handlers set.
 */
export interface Request extends IncomingMessage {
  /**
   * Opens a WebSocket connection with the `server`, such as a `WebSocketServer` of the `ws` package, and resolves with the connected client. Set by `onUpgrade` on upgrade requests.
   */
  connect?: <Client>(server: {
    handleUpgrade(
      request: IncomingMessage,
      socket: Duplex,
      head: Buffer,
      callback: (client: Client) => void,
    ): void;
  }) => Promise<Client> | undefined;
  /**
   * Cookie values, by cookie name. Set by `getCookies`.
   */
  cookies?: Record<string, string | undefined>;
  /**
   * Parsed URL of the request. Set by `setHref`.
   */
  href?: URL;
  /**
   * Values of the URL groups matched by `matchUrl`, by group name.
   */
  matches?: Record<string, string | undefined>;
  /**
   * Method of the request, such as `GET`. Always set on the requests of an HTTP server.
   */
  method: string;
  /**
   * Decoded values of the parameters of the route that `routeFolder` matched, by parameter name: a list of segments for a catch-all. Set by `routeFolder`.
   */
  params?: RouteParamMap;
  /**
   * Part of the URL path that remains to be routed. Set by `setHref`, then shortened by `routeUrl` and `matchUrl` for the handler of the matched route, and set by `routeFolder` to the part that a catch-all covers.
   */
  pathname?: string;
  /**
   * Returns the response of this request. Set by the adapters.
   */
  respond: Respond;
  /**
   * Session values, or `null` if there is no session. Set by the `session` handler.
   */
  session?: Session | null;
  /**
   * URL of the request, as in its request line. Always set on the requests of an HTTP server.
   */
  url: string;
}
