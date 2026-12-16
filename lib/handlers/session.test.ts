import { expect, test } from "vitest";

import { ask } from "../tools/ask.ts";
import { clearSession } from "../tools/clearSession.ts";
import { getSessionValue } from "../tools/getSessionValue.ts";
import { sessionStoreMap } from "../tools/sessionStoreMap.ts";
import { setSessionValue } from "../tools/setSessionValue.ts";
import { combine } from "./combine.ts";
import { session } from "./session.ts";
import { writeCookies } from "./writeCookies.ts";

test("creates session", async () => {
  const store = sessionStoreMap();
  const handler = combine(
    writeCookies,
    session({
      generateKey() {
        return Promise.resolve("newKey");
      },
      store,
    }),
    async (request, next) => {
      expect(request.session).toBeNull();
      request.session = { data: 42 };
      const response = await next(request);
      return response;
    },
  );
  const response = await ask(handler);
  expect(await response.toString()).toMatchSnapshot();
  expect((await store.get("newKey"))?.data).toBe(42);
});

test("uses existing session", async () => {
  const store = sessionStoreMap();
  await store.set("currentKey", {
    name: "value",
  });
  const handler = combine(
    session({
      store,
    }),
    async (request, next) => {
      expect(getSessionValue(request, "name")).toBe("value");
      expect(getSessionValue(request, "unknown", 42)).toBe(42);
      const response = await next(request);
      return response;
    },
  );
  const response = await ask(handler, {
    cookies: {
      session: "currentKey",
    },
  });
  expect(await response.toString()).toMatchSnapshot();
});

test("updates session value only when necessary", async () => {
  const store = sessionStoreMap();
  await store.set("currentKey", {
    name: "value",
  });
  store.set = () => {
    throw new Error("Set session value");
  };
  const handler = combine(
    session({
      store,
    }),
    async (request, next) => {
      expect(setSessionValue(request, "name", "value")).toBe("value");
      const response = await next(request);
      return response;
    },
  );
  await ask(handler, {
    cookies: {
      session: "currentKey",
    },
  });
});

test("refreshes session key", async () => {
  const store = sessionStoreMap();
  await store.set("currentKey", {
    name: "value",
  });
  const handler = combine(
    writeCookies,
    session({
      generateKey() {
        return Promise.resolve("newKey");
      },
      store,
    }),
    async (request, next) => {
      const response = await next(request);
      response.refreshSession = true;
      return response;
    },
  );
  const response = await ask(handler, {
    cookies: {
      session: "currentKey",
    },
  });
  expect(await response.toString()).toMatchSnapshot();
});

test("deletes existing session", async () => {
  const store = sessionStoreMap();
  await store.set("currentKey", {
    name: "value",
  });
  const handler = combine(
    writeCookies,
    session({
      store,
    }),
    async (request, next) => {
      clearSession(request);
      const response = await next(request);
      return response;
    },
  );
  const response = await ask(handler, {
    cookies: {
      session: "currentKey",
    },
  });
  expect(await response.toString()).toMatchSnapshot();
});
