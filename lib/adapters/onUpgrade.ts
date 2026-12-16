import { kServerResponse } from "_http_server";
import type { IncomingMessage, Server, ServerResponse } from "http";
import type { Socket } from "net";
import type { Duplex } from "stream";

import { respond } from "../tools/respond.ts";
import type { Handler, Request, Response } from "../types.ts";

/**
 * Adapts the `next` handler to a listener of the `upgrade` event of a Node HTTP server.
 * The `request.connect` function opens the WebSocket connection, and `request.respond` creates a response on the socket of the request, to reject the upgrade.
 *
 * @param next The handler of the upgrade requests.
 * @returns A listener of the `upgrade` event.
 */
export function onUpgrade(next: Handler) {
  return async function handler(
    this: Server,
    incomingMessage: IncomingMessage,
    socket: Duplex,
    head: Buffer,
  ) {
    const request = incomingMessage as Request;
    request.connect = function connect(server) {
      if (head != null) {
        // If upgrade request, return websocket connexion
        return new Promise((resolve) => {
          server.handleUpgrade(request, socket, head, resolve);
        });
      }
    };
    const { [kServerResponse]: ServerResponseClass } = this as Server & {
      [kServerResponse]: typeof ServerResponse;
    };
    request.respond = function respondToRequest(options) {
      if (options == null) {
        return EMPTY_RESPONSE;
      }
      if ("respond" in options && options.respond != null) {
        // If request object is provided, return its response object
        return options.respond();
      }
      // Build response object according to native HTTP server
      const response = new ServerResponseClass(request);
      response.shouldKeepAlive = false;
      response.assignSocket(socket as Socket);
      response.on(
        "finish",
        finishHandler.bind(undefined, request, response, socket as Socket),
      );
      return respond(response, options);
    };
    const message = await next(request, request.respond);
    if (!message.writableEnded) {
      message.end();
    }
  };
}

function finishHandler(
  request: Request,
  response: ServerResponse,
  socket: Socket,
) {
  response.detachSocket(socket);
  request.emit("close");
  if ((response as ServerResponse & { _last?: boolean })._last) {
    if (typeof socket.destroySoon === "function") {
      socket.destroySoon();
    } else {
      socket.end();
    }
  }
}

// Stands in for the response of an upgrade request that is not rejected
const EMPTY_RESPONSE = {
  addTrailers() {},
  end() {},
  flushHeaders() {},
  getHeader() {},
  getHeaderNames() {},
  getHeaders() {},
  hasHeader() {},
  headersSent: true,
  removeHeader() {},
  sendDate: false,
  setHeader() {},
  setTimeout() {},
  socket: null,
  statusCode: 200,
  statusMessage: "OK",
  writableEnded: true,
  writableFinished: true,
  write() {},
  writeContinue() {},
  writeHead() {},
  writeProcessing() {},
} as unknown as Response;
