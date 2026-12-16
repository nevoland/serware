import { expect, test } from "vitest";

import type { Request } from "../types.ts";
import { stop } from "./stop.ts";

test("returns the response of the request", async () => {
  const response = {};
  const request = {
    respond: () => Promise.resolve(response),
  } as unknown as Request;
  expect(await stop(request)).toBe(response);
});
