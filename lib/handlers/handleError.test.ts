import { Buffer } from "buffer";
import { Agent, createServer, get } from "http";
import type { AddressInfo } from "net";

import { expect, test } from "vitest";

import { MockSocket } from "../adapters/MockSocket.ts";
import { onRequest } from "../adapters/onRequest.ts";
import { HTTPError } from "../errors/HTTPError.ts";
import { withText } from "../responses/withText.ts";
import { ask } from "../tools/ask.ts";
import { setCookie } from "../tools/setCookie.ts";
import { combine } from "./combine.ts";
import { handleError } from "./handleError.ts";
import { writeBody } from "./writeBody.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeCookies } from "./writeCookies.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("handles error", async () => {
  const handler = combine(
    handleError({
      callback(error, _, response) {
        response.body = String(error);
        return response;
      },
    }),
    () => {
      throw new Error("Some error occurred");
    },
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("returns error by default", async () => {
  const handler = combine(handleError(), () => {
    throw new HTTPError(404);
  });
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("sets the headers of the error", async () => {
  const handler = combine(handleError(), () => {
    throw new HTTPError(405, undefined, { Allow: "GET, HEAD" });
  });
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("writes content length of buffer body", async () => {
  const handler = combine(
    handleError({
      callback(_error, _, response) {
        response.body = Buffer.from("Should be 13.");
      },
    }),
    () => {
      throw new HTTPError(500);
    },
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("clears what the next handlers set on the response", async () => {
  const handler = combine(handleError(), writeCookies, (request) => {
    const response = request.respond({
      body: "Should not be sent",
      headers: { "Content-Type": "application/json", "X-Custom": "value" },
      status: 201,
    });
    response.compress = true;
    response.statusMessage = "Custom";
    setCookie(response, "name", "value");
    throw new HTTPError(403);
  });
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("closes the connection if the headers are already sent", async () => {
  const socket = new MockSocket();
  const errorList: unknown[] = [];
  const handler = combine(
    handleError({
      callback(error) {
        errorList.push(error);
      },
    }),
    (request) => {
      const response = request.respond();
      response.writeHead(200, { "Content-Type": "text/plain" });
      response.write("Partial");
      throw new Error("Failed while writing");
    },
  );
  const response = await ask(handler, { socket });
  expect(errorList).toEqual([new Error("Failed while writing")]);
  expect(response.destroyed).toBe(true);
  expect(socket.destroyed).toBe(true);
  expect(Buffer.concat(socket.chunks).toString()).not.toContain(
    "Internal Server Error",
  );
});

test("keeps the connection usable for the next requests", async () => {
  const socketList: unknown[] = [];
  const handler = combine(
    handleError(),
    writeBody,
    writeHeaders,
    writeContentLength,
    (request) => {
      socketList.push(request.socket);
      if (request.url === "/missing") {
        throw new HTTPError(404);
      }
      return request.respond(withText("Found"));
    },
  );
  const server = createServer(onRequest(handler));
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });
  const { port } = server.address() as AddressInfo;
  // Sends the requests one after the other on the same connection
  const agent = new Agent({ keepAlive: true, maxSockets: 1 });
  try {
    expect(await send(agent, port, "/missing")).toEqual({
      body: "Not Found",
      statusCode: 404,
    });
    expect(await send(agent, port, "/")).toEqual({
      body: "Found",
      statusCode: 200,
    });
    expect(socketList).toHaveLength(2);
    expect(socketList[1]).toBe(socketList[0]);
  } finally {
    agent.destroy();
    server.closeAllConnections();
    await new Promise((resolve) => {
      server.close(resolve);
    });
  }
});

function send(agent: Agent, port: number, path: string) {
  return new Promise<{ body: string; statusCode: number | undefined }>(
    (resolve, reject) => {
      const outgoing = get(
        { agent, host: "127.0.0.1", path, port },
        (response) => {
          let body = "";
          response.setEncoding("utf8");
          response.on("data", (chunk: string) => {
            body += chunk;
          });
          response.on("end", () => {
            resolve({ body, statusCode: response.statusCode });
          });
        },
      );
      outgoing.on("error", reject);
      // Fails instead of waiting for a response that never comes
      outgoing.setTimeout(2000, () => {
        outgoing.destroy(new Error(`No response to ${path}`));
      });
    },
  );
}
