import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { combine } from "./combine.ts";
import { writeBody } from "./writeBody.ts";

test("writes body", async () => {
  const handler = combine(writeBody, async (request, next) => {
    const response = await next(request);
    response.body = "Response body";
    return response;
  });
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
});
