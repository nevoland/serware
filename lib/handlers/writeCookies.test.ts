import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { getNow } from "../tools/getNow.ts";
import { setCookie } from "../tools/setCookie.ts";
import { combine } from "./combine.ts";
import { writeCookies } from "./writeCookies.ts";

test("writes cookies", async () => {
  const handler = combine(writeCookies, async (request, next) => {
    const response = await next(request);
    setCookie(response, "first", "value", {
      expires: new Date(getNow()),
      httpOnly: true,
      sameSite: "lax",
    });
    setCookie(response, "second", "42");
    return response;
  });
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});

test("writes nothing when no cookies set", async () => {
  const handler = combine(
    writeCookies,
    async (request, next) => await next(request),
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});
