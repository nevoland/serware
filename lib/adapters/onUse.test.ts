import { once } from "node:events";
import { type Server, createServer } from "node:http";
import type { AddressInfo } from "node:net";

import express, {
  type ErrorRequestHandler,
  type RequestHandler,
} from "express";
import { afterEach, expect, test } from "vitest";

import { combine } from "../handlers/combine.ts";
import { exact } from "../handlers/exact.ts";
import { routeUrl } from "../handlers/routeUrl.ts";
import { writeBody } from "../handlers/writeBody.ts";
import { writeContentLength } from "../handlers/writeContentLength.ts";
import { writeHeaders } from "../handlers/writeHeaders.ts";
import { withText } from "../responses/withText.ts";
import { onUse } from "./onUse.ts";

let server: Server | undefined;

afterEach(() => {
  server?.close();
  server = undefined;
});

async function listen(
  ...middlewareList: (RequestHandler | ErrorRequestHandler)[]
): Promise<string> {
  const app = express();
  for (const middleware of middlewareList) {
    app.use(middleware);
  }
  server = createServer(app).listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  return `http://127.0.0.1:${port}`;
}

test("responds with the Serware handlers", async () => {
  let isFinished = false;
  const address = await listen(
    ((_request, response, next) => {
      response.once("finish", () => {
        isFinished = true;
      });
      next();
    }) satisfies RequestHandler,
    onUse(
      combine(writeBody, writeHeaders, writeContentLength, (request) =>
        request.respond(withText("Hello")),
      ),
    ),
  );
  const response = await fetch(`${address}/`);
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toBe("text/plain");
  expect(response.headers.get("content-length")).toBe("5");
  expect(await response.text()).toBe("Hello");
  // The client stops reading after `Content-Length` bytes, even when the response does not end
  await expect.poll(() => isFinished, { timeout: 1000 }).toBe(true);
});

test("passes unmatched requests to the next middleware", async () => {
  const address = await listen(
    onUse(
      combine(
        writeBody,
        writeHeaders,
        writeContentLength,
        routeUrl({
          "/serware": exact((request) => request.respond(withText("Serware"))),
        }),
      ),
    ),
    ((_request, response) => {
      response.status(201).send("Express");
    }) satisfies RequestHandler,
  );
  const serwareResponse = await fetch(`${address}/serware`);
  expect(await serwareResponse.text()).toBe("Serware");
  const expressResponse = await fetch(`${address}/express`);
  expect(expressResponse.status).toBe(201);
  expect(await expressResponse.text()).toBe("Express");
});

test("resolves `next` once the next middleware finished the response", async () => {
  const statusCodeList: number[] = [];
  const address = await listen(
    onUse(async (request, next) => {
      const response = await next(request);
      statusCodeList.push(response.statusCode, Number(response.writableEnded));
      return response;
    }),
    ((_request, response) => {
      response.status(202).send("Express");
    }) satisfies RequestHandler,
  );
  const response = await fetch(`${address}/`);
  expect(await response.text()).toBe("Express");
  await expect.poll(() => statusCodeList).toEqual([202, 1]);
});

test("passes errors to the next error middleware", async () => {
  const address = await listen(
    onUse(
      combine(writeBody, writeHeaders, writeContentLength, () => {
        throw new Error("Failure");
      }),
    ),
    ((error, _request, response, _next) => {
      response.status(500).send(error.message);
    }) satisfies ErrorRequestHandler,
  );
  const response = await fetch(`${address}/`);
  expect(response.status).toBe(500);
  expect(await response.text()).toBe("Failure");
});
