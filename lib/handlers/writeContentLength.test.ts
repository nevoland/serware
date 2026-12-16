import { Buffer } from "buffer";

import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { combine } from "./combine.ts";
import { writeBody } from "./writeBody.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("writes content length", async () => {
  const handler = combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    async (request, next) => {
      const response = await next(request);
      response.body = "Should be 13.";
      return response;
    },
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("writes content length of buffer body", async () => {
  const handler = combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    async (request, next) => {
      const response = await next(request);
      response.body = Buffer.from("Should be 13.");
      return response;
    },
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});
