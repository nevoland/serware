import { expect, test } from "vitest";

import { STATUS_CODES } from "../constants/STATUS_CODES.ts";
import { ask } from "../tools/ask.ts";
import { combine } from "./combine.ts";
import { routeMethod } from "./routeMethod.ts";
import { writeBody } from "./writeBody.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("routes method", async () => {
  const handler = combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    routeMethod({
      GET: async (request) => {
        const response = await request.respond();
        response.body = "This is GET";
        return response;
      },
      POST: async (request) => {
        const response = await request.respond();
        response.body = "This is POST";
        return response;
      },
      PUT: async (request) => {
        const response = await request.respond();
        response.body = "This is PUT";
        return response;
      },
    }),
    (request) =>
      request.respond({ statusCode: STATUS_CODES.METHOD_NOT_ALLOWED }),
  );
  const responseGET = await ask(handler, {
    method: "GET",
  });
  expect(await responseGET.toString()).toMatchSnapshot("matches GET");
  const responsePOST = await ask(handler, {
    method: "POST",
  });
  expect(await responsePOST.toString()).toMatchSnapshot("matches POST");
  const responsePUT = await ask(handler, {
    method: "PUT",
  });
  expect(await responsePUT.toString()).toMatchSnapshot("matches PUT");
  const responseDELETE = await ask(handler, {
    method: "DELETE",
  });
  expect(await responseDELETE.toString()).toMatchSnapshot(
    "matches not allowed",
  );
});
