import { expect, test } from "vitest";

import { STATUS_CODES } from "../constants/STATUS_CODES.ts";
import { ask } from "../tools/ask.ts";
import type { Request } from "../types.ts";
import { combine } from "./combine.ts";
import { exact } from "./exact.ts";
import { routeUrl } from "./routeUrl.ts";
import { writeBody } from "./writeBody.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("routes url", async () => {
  const handlerA = async (request: Request) => {
    const response = await request.respond();
    response.body = "This is A";
    return response;
  };
  const handler = combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    routeUrl({
      "/a": handlerA,
      "/ab": async (request) => {
        const response = await request.respond();
        response.body = "This is AB";
        return response;
      },
      "/b": exact(async (request) => {
        const response = await request.respond();
        response.body = "This is B";
        return response;
      }),
      "/c": routeUrl({
        "": async (request) => {
          const response = await request.respond();
          response.body = "This is C";
          return response;
        },
        "/a": handlerA,
        "/d": async (request) => {
          const response = await request.respond();
          response.body = "This is C/D";
          return response;
        },
      }),
    }),
    (request) => request.respond({ statusCode: STATUS_CODES.NOT_FOUND }),
  );
  const responseA = await ask(handler, {
    url: "/a",
  });
  expect(await responseA.toString()).toMatchSnapshot("matches A");
  const responseAA = await ask(handler, {
    url: "/aa",
  });
  expect(await responseAA.toString()).toMatchSnapshot("matches A through AA");
  const responseB = await ask(handler, {
    url: "/b",
  });
  expect(await responseB.toString()).toMatchSnapshot("matches B");
  const responseBB = await ask(handler, {
    url: "/bb",
  });
  expect(await responseBB.toString()).toMatchSnapshot("matches nothing");
  const responseAB = await ask(handler, {
    url: "/ab",
  });
  expect(await responseAB.toString()).toMatchSnapshot("matches AB");
  const responseC = await ask(handler, {
    url: "/c",
  });
  expect(await responseC.toString()).toMatchSnapshot("matches C");
  const responseCD = await ask(handler, {
    url: "/c/d",
  });
  expect(await responseCD.toString()).toMatchSnapshot("matches C/D");
  const responseCA = await ask(handler, {
    url: "/c/a",
  });
  expect(await responseCA.toString()).toMatchSnapshot("matches A through C");
});
