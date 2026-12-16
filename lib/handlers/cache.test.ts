import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { keyTransform } from "../tools/keyTransform.ts";
import type { CacheEntry, Request } from "../types.ts";
import { cache } from "./cache.ts";
import { combine } from "./combine.ts";
import { writeBody } from "./writeBody.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("responds with the cached response", async () => {
  let callCount = 0;
  const handler = combine(
    writeBody,
    writeHeaders,
    cache({
      store: keyTransform((request: Request) => request.url)(
        new Map<string, CacheEntry>(),
      ),
    }),
    (request) => {
      callCount += 1;
      return request.respond({ body: "Not found", status: 404 });
    },
  );
  const response = await (await ask(handler)).toString();
  const cachedResponse = await (await ask(handler)).toString();
  expect(callCount).toBe(1);
  expect(cachedResponse).toBe(response);
  expect(cachedResponse).toMatchSnapshot();
});
