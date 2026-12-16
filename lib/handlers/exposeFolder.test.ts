import { fileURLToPath } from "node:url";

import { expect, test } from "vitest";

import { STATUS_CODES } from "../constants/STATUS_CODES.ts";
import { ask } from "../tools/ask.ts";
import { combine } from "./combine.ts";
import { exposeFolder } from "./exposeFolder.ts";
import { writeBody } from "./writeBody.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("exposes folder", async () => {
  const handler = combine(
    writeBody,
    writeHeaders,
    exposeFolder({
      lastModified: false,
      path: fileURLToPath(new URL("../tests/fixtures/files", import.meta.url)),
    }),
    (request) => request.respond({ statusCode: STATUS_CODES.NOT_FOUND }),
  );
  const response1 = await ask(handler, {
    url: "/data.json",
  });
  expect(await response1.toString()).toMatchSnapshot("returns json file");
  const response2 = await ask(handler, {
    url: "/page.html",
  });
  expect(await response2.toString()).toMatchSnapshot("returns html file");
  const response3 = await ask(handler, {
    headers: {
      "accept-encoding": "br,gzip",
    },
    url: "/data.json",
  });
  expect(await response3.toBinary()).toMatchSnapshot(
    "returns compressed json file",
  );
  const response4 = await ask(handler, {
    headers: {
      "accept-encoding": "br,gzip",
    },
    url: "/missing.file",
  });
  expect(await response4.toString()).toMatchSnapshot("returns not found");
  const response5 = await ask(handler, {
    url: "/Example%20Text.txt",
  });
  expect(await response5.toString()).toMatchSnapshot("returns txt file");
});
