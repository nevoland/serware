import { fileURLToPath } from "node:url";

import { expect, test, vi } from "vitest";

import { HTTPError } from "../errors/HTTPError.ts";
import { withJson } from "../responses/withJson.ts";
import { withText } from "../responses/withText.ts";
import { ask } from "../tools/ask.ts";
import type { Handler, RouteEntry } from "../types.ts";
import { combine } from "./combine.ts";
import { exposeFolder } from "./exposeFolder.ts";
import { handleError } from "./handleError.ts";
import { routeFolder } from "./routeFolder.ts";
import { routeUrl } from "./routeUrl.ts";
import { writeBody } from "./writeBody.ts";
import { writeContentLength } from "./writeContentLength.ts";
import { writeHeaders } from "./writeHeaders.ts";

test("runs the middlewares of the folders of a file, root first", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["routes/_middleware.ts", trace(traceList, "root")],
        ["routes/api/_middleware.ts", trace(traceList, "api")],
        [
          "routes/api/users/[id]/_middleware.ts",
          (request, next) => {
            traceList.push(`id ${request.params?.["id"]}`);
            return next(request);
          },
        ],
        ["routes/api/users/[id]/GET.ts", respondWithRequest],
        ["routes/{[locale]}/_middleware.ts", trace(traceList, "locale")],
        ["routes/{[locale]}/about/GET.ts", respondWithRequest],
      ]),
      { prefix: "routes/" },
    ),
  );
  const userResponse = await ask(handler, { url: "/api/users/42" });
  expect(await userResponse.toString()).toMatchSnapshot("user");
  expect(traceList.splice(0)).toEqual(["root", "api", "id 42"]);
  const aboutResponse = await ask(handler, { url: "/about" });
  expect(await aboutResponse.toString()).toMatchSnapshot("about");
  expect(traceList.splice(0)).toEqual(["root", "locale"]);
});

test("routes the files of the groups of a folder", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["(public)/posts/GET.ts", respondWithText("Posts")],
        ["(signed-in)/_middleware.ts", trace(traceList, "signed-in")],
        ["(signed-in)/posts/POST.ts", respondWithText("Posted")],
      ]),
    ),
  );
  const getResponse = await ask(handler, { url: "/posts" });
  expect(await getResponse.toString()).toMatchSnapshot("GET");
  const postResponse = await ask(handler, { method: "POST", url: "/posts" });
  expect(await postResponse.toString()).toMatchSnapshot("POST");
  const deleteResponse = await ask(handler, {
    method: "DELETE",
    url: "/posts",
  });
  expect(await deleteResponse.toString()).toMatchSnapshot("DELETE");
  // The middleware of a group is that of its parent
  expect(traceList).toEqual(["signed-in", "signed-in", "signed-in"]);
});

test("serves the files that a catch-all covers with exposeFolder", async () => {
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        [
          "files/{[...path]}/GET.ts",
          exposeFolder({
            lastModified: false,
            path: fileURLToPath(
              new URL("../tests/fixtures/files", import.meta.url),
            ),
          }),
        ],
      ]),
    ),
  );
  const dataResponse = await ask(handler, { url: "/files/data.json" });
  expect(await dataResponse.toString()).toMatchSnapshot("file");
  const textResponse = await ask(handler, {
    url: "/files/Example%20Text.txt",
  });
  expect(await textResponse.toString()).toMatchSnapshot("encoded file name");
  // The missing file goes to the next handler, with the URL path restored
  const missingResponse = await ask(handler, { url: "/files/missing.txt" });
  expect(await missingResponse.toString()).toMatchSnapshot("missing file");
});

test("hands what an error handler throws to the next one up", async () => {
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["_error.ts", handleError()],
        ["api/_error.ts", answerNotFoundInJson],
        [
          "api/boom/GET.ts",
          () => {
            throw new Error("Boom");
          },
        ],
        [
          "api/missing/GET.ts",
          () => {
            throw new HTTPError(404);
          },
        ],
      ]),
    ),
  );
  const missingResponse = await ask(handler, { url: "/api/missing" });
  expect(await missingResponse.toString()).toMatchSnapshot(
    "nearest error handler",
  );
  const boomResponse = await ask(handler, { url: "/api/boom" });
  expect(await boomResponse.toString()).toMatchSnapshot(
    "next error handler up",
  );
});

test("runs the nearest not-found handler after the middlewares of the deepest folder", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["_middleware.ts", trace(traceList, "root")],
        [
          "_404.ts",
          () => {
            throw new HTTPError(404);
          },
        ],
        ["_error.ts", handleError()],
        ["api/_middleware.ts", trace(traceList, "api")],
        ["api/_error.ts", answerNotFoundInJson],
        ["api/users/GET.ts", respondWithText("Users")],
        ["docs/_404.ts", respondWithText("No such document", 404)],
        ["docs/guide/GET.ts", respondWithText("Guide")],
      ]),
    ),
  );
  const apiResponse = await ask(handler, { url: "/api/nope" });
  expect(await apiResponse.toString()).toMatchSnapshot("API");
  expect(traceList.splice(0)).toEqual(["root", "api"]);
  const rootResponse = await ask(handler, { url: "/nope" });
  expect(await rootResponse.toString()).toMatchSnapshot("root");
  expect(traceList.splice(0)).toEqual(["root"]);
  const documentResponse = await ask(handler, { url: "/docs/nope" });
  expect(await documentResponse.toString()).toMatchSnapshot("document");
  expect(traceList.splice(0)).toEqual(["root"]);
});

test("answers 405 with the methods of the route, and HEAD with the GET file", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["_middleware.ts", trace(traceList, "root")],
        ["users/GET.ts", respondWithText("Users")],
        ["users/PUT.ts", respondWithText("Updated")],
      ]),
    ),
  );
  const deleteResponse = await ask(handler, {
    method: "DELETE",
    url: "/users",
  });
  expect(await deleteResponse.toString()).toMatchSnapshot("DELETE");
  expect(traceList.splice(0)).toEqual(["root"]);
  const headResponse = await ask(handler, { method: "HEAD", url: "/users" });
  expect(headResponse.statusCode).toBe(200);
  expect(traceList.splice(0)).toEqual(["root"]);
});

test("hands the paths that no route covers to the next handler untouched", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["_middleware.ts", trace(traceList, "root")],
        ["users/GET.ts", respondWithText("Users")],
      ]),
    ),
  );
  const response = await ask(handler, { url: "/nope" });
  expect(await response.toString()).toMatchSnapshot();
  expect(traceList).toEqual([]);
});

test("restores the URL path and the parameters before calling the next handler, under routeUrl", async () => {
  const handler = serve(
    routeUrl({
      "/api": routeFolder(
        entryListFromHandlerList([
          ["users/GET.ts", respondWithRequest],
          ["users/[id]/GET.ts", (request, next) => next(request)],
        ]),
      ),
    }),
  );
  const usersResponse = await ask(handler, { url: "/api/users" });
  expect(await usersResponse.toString()).toMatchSnapshot("routed");
  const userResponse = await ask(handler, { url: "/api/users/42" });
  expect(await userResponse.toString()).toMatchSnapshot("handed over");
});

test("answers 400 to a segment that is not valid percent-encoding", async () => {
  const traceList: string[] = [];
  const handler = serve(
    routeFolder(
      entryListFromHandlerList([
        ["_middleware.ts", trace(traceList, "root")],
        ["_error.ts", handleError()],
        ["users/[id]/GET.ts", respondWithText("User")],
      ]),
    ),
  );
  const response = await ask(handler, { url: "/users/%E0%A4%A" });
  expect(await response.toString()).toMatchSnapshot();
  expect(traceList).toEqual(["root"]);
});

test("loads each module once, on first use", async () => {
  const middlewareModule = vi.fn<RouteEntry["module"]>(() =>
    Promise.resolve({ default: trace([], "root") }),
  );
  const getModule = vi.fn<RouteEntry["module"]>(() =>
    Promise.resolve({ default: respondWithText("Users") }),
  );
  const errorModule = vi.fn<RouteEntry["module"]>(() =>
    Promise.resolve({ default: handleError() }),
  );
  const handler = serve(
    routeFolder([
      { module: middlewareModule, path: "_middleware.ts" },
      { module: errorModule, path: "_error.ts" },
      { module: getModule, path: "users/GET.ts" },
    ]),
  );
  expect(middlewareModule).not.toHaveBeenCalled();
  expect(getModule).not.toHaveBeenCalled();
  await Promise.all([
    ask(handler, { url: "/users" }),
    ask(handler, { url: "/users" }),
  ]);
  await ask(handler, { method: "DELETE", url: "/users" });
  expect(middlewareModule).toHaveBeenCalledTimes(1);
  expect(getModule).toHaveBeenCalledTimes(1);
  // Loaded on the first error, the 405
  expect(errorModule).toHaveBeenCalledTimes(1);
});

test("only routes the files named after methods and the special files", async () => {
  const helperModule = vi.fn<RouteEntry["module"]>(() =>
    Promise.reject(new Error("Not a route")),
  );
  const handler = serve(
    routeFolder([
      ...entryListFromHandlerList([["api/GET.ts", respondWithText("API")]]),
      { module: helperModule, path: "api/helper.ts" },
      { module: helperModule, path: "api/[id].ts" },
    ]),
  );
  const response = await ask(handler, { url: "/api" });
  expect(await response.toString()).toMatchSnapshot();
  const idResponse = await ask(handler, { url: "/api/42" });
  expect(idResponse.statusCode).toBe(404);
  expect(helperModule).not.toHaveBeenCalled();
});

test("throws at creation for invalid routes", () => {
  expect(() =>
    routeFolder(
      entryListFromHandlerList([
        ["(a)/GET.ts", respondWithText("A")],
        ["(b)/GET.ts", respondWithText("B")],
      ]),
    ),
  ).toThrow('"(a)/GET.ts" and "(b)/GET.ts" have the same path "GET"');
});

/**
 * Serves the `router`, with the handlers of the response before it and a handler of what it hands over after it.
 */
function serve(router: Handler): Handler {
  return combine(
    handleError(),
    writeBody,
    writeHeaders,
    writeContentLength,
    router,
    (request) =>
      request.respond(
        withText(
          `Next: ${request.pathname} ${JSON.stringify(request.params)}`,
          {
            statusCode: 404,
          },
        ),
      ),
  );
}

function entryListFromHandlerList(
  handlerList: readonly (readonly [string, Handler])[],
): RouteEntry[] {
  return handlerList.map(([path, handler]) => ({
    module: () => Promise.resolve({ default: handler }),
    path,
  }));
}

function trace(traceList: string[], name: string): Handler {
  return (request, next) => {
    traceList.push(name);
    return next(request);
  };
}

function respondWithText(text: string, statusCode = 200): Handler {
  return (request) => request.respond(withText(text, { statusCode }));
}

const respondWithRequest: Handler = (request) =>
  request.respond(
    withJson({ params: request.params, pathname: request.pathname }),
  );

/**
 * Answers the not-found errors in JSON, and throws the other ones again.
 */
const answerNotFoundInJson: Handler = async (request, next) => {
  try {
    return await next(request);
  } catch (error) {
    if (error instanceof HTTPError && error.statusCode === 404) {
      return request.respond(
        withJson({ error: "Not found" }, { statusCode: 404 }),
      );
    }
    throw error;
  }
};
