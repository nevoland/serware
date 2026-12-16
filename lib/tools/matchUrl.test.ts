import { expect, test } from "vitest";

import { STATUS_CODES } from "../constants/STATUS_CODES.ts";
import { combine } from "../handlers/combine.ts";
import { exact } from "../handlers/exact.ts";
import { writeBody } from "../handlers/writeBody.ts";
import { writeContentLength } from "../handlers/writeContentLength.ts";
import { writeHeaders } from "../handlers/writeHeaders.ts";
import { ask } from "./ask.ts";
import { matchUrl } from "./matchUrl.ts";

test("matches url patterns", async () => {
  const handler = combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    matchUrl(
      /^\/([a-z_]+)\/([0-9]+)/,
      ["project", "id"],
      exact((request) =>
        request.respond({
          body: JSON.stringify(request.matches, null, 2),
        }),
      ),
    ),
    (request) => request.respond({ statusCode: STATUS_CODES.NOT_FOUND }),
  );
  const responseA = await ask(handler, {
    url: "/serware/123",
  });
  expect(await responseA.toString()).toMatchSnapshot("matches the URL");
  const responseB = await ask(handler, {
    url: "/serware",
  });
  expect(await responseB.toString()).toMatchSnapshot("does not match the URL");
});
