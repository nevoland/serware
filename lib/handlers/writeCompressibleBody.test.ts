import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { combine } from "./combine.ts";
import { writeCompressibleBody } from "./writeCompressibleBody.ts";
import { writeContentEncoding } from "./writeContentEncoding.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeCookies } from "./writeCookies.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("writes body in br", async () => {
  const handler = combine(
    writeCompressibleBody,
    writeHeaders,
    writeContentEncoding,
    writeCookies,
    async (request, next) => {
      const response = await next(request);
      response.compress = true;
      response.body = "Response body";
      return response;
    },
  );
  const response = await ask(handler, {
    headers: {
      "accept-encoding": "br",
    },
  });
  expect(await response.toBinary()).toMatchSnapshot();
});

test("writes uncompressed body if no compatible acceptable encoding found", async () => {
  const handler = combine(
    writeCompressibleBody,
    writeHeaders,
    writeContentLength,
    writeContentEncoding,
    writeCookies,
    async (request, next) => {
      const response = await next(request);
      response.compress = true;
      response.body = "Response body";
      return response;
    },
  );
  const response = await ask(handler, {
    headers: {
      "accept-encoding": "deflate",
    },
  });
  expect(await response.toString()).toMatchSnapshot();
});
