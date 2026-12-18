import { HTTPError } from "../errors/HTTPError.ts";
import { baseNameFromPath, createRouteTree } from "../tools/createRouteTree.ts";
import { errorHandlerFromRouteFile } from "../tools/errorHandlerFromRouteFile.ts";
import { errorHandlerFromRouteFolder } from "../tools/errorHandlerFromRouteFolder.ts";
import { matchRoute } from "../tools/matchRoute.ts";
import { methodListFromRouteFolder } from "../tools/methodListFromRouteFolder.ts";
import { middlewareListFromRouteFile } from "../tools/middlewareListFromRouteFile.ts";
import { middlewareListFromRouteFolder } from "../tools/middlewareListFromRouteFolder.ts";
import { notFoundHandlerFromRouteFolder } from "../tools/notFoundHandlerFromRouteFolder.ts";
import { setHref } from "../tools/setHref.ts";
import type {
  Handler,
  NextHandler,
  Request,
  Response,
  RouteEntry,
  RouteFile,
  RouteFolder,
  RouteFolderOptions,
  RouteMatch,
  RouteParamMap,
} from "../types.ts";
import { combine } from "./combine.ts";

/**
 * Routes the requests to the modules of a route folder, as listed by `vite-plugin-module-list`: folders give the URL path, files named after HTTP methods answer the requests, and the `_middleware`, `_error` and `_404` files apply to their folder and its subfolders. Each module default-exports a handler, and is loaded on first use.
 *
 * ```text
 * routes/
 * ├── GET.ts                         # /
 * ├── _middleware.ts                 # Runs on all routes
 * ├── _error.ts                      # Fallback error handler
 * ├── _404.ts                        # Global not-found
 * ├── health/
 * │   └── GET.ts                     # /health
 * ├── (internal)/
 * │   └── metrics/
 * │       └── GET.ts                 # /metrics
 * ├── api/
 * │   ├── _middleware.ts             # Auth, rate limiting for /api/*
 * │   ├── _error.ts                  # API errors as JSON
 * │   └── users/
 * │       ├── GET.ts                 # /api/users
 * │       ├── POST.ts                # POST /api/users
 * │       └── [id]/
 * │           ├── GET.ts             # /api/users/:id
 * │           ├── PUT.ts             # PUT /api/users/:id
 * │           └── posts/
 * │               └── [postId]/
 * │                   └── GET.ts     # /api/users/:id/posts/:postId
 * ├── files/
 * │   └── {[version]}/
 * │       └── {[...path]}/
 * │           └── GET.ts             # /files{/:version}?/:path*
 * ├── posts/
 * │   └── [slug]_preview.html/
 * │       └── GET.ts                 # /posts/{:slug}_preview.html
 * ├── tags/
 * │   └── %5Bspecial%5D/
 * │       └── GET.ts                 # /tags/[special]
 * └── {[locale]}/
 *     ├── _error.ts                  # Localized error pages
 *     └── about/
 *         └── GET.ts                 # {/:locale}?/about
 * ```
 *
 * | Name                  | Kind                | Matches                                                 |
 * | --------------------- | ------------------- | ------------------------------------------------------- |
 * | `health`              | text                | the segment `health`, case-sensitive                    |
 * | `%5Bspecial%5D`       | text, escaped       | the segment `[special]`, sent raw or as `%5Bspecial%5D` |
 * | `(internal)`          | group               | no segment: it only groups files                        |
 * | `[id]`                | parameter           | any non-empty segment                                   |
 * | `[slug]_preview.html` | parameter with text | `hello_preview.html`, with `slug` set to `hello`        |
 * | `[...path]`           | catch-all           | one or more segments                                    |
 * | `{[locale]}`          | optional parameter  | one segment, or none                                    |
 * | `{[...path]}`         | optional catch-all  | zero or more segments                                   |
 *
 * Literal text is percent-decoded once the brackets are parsed, so `%5B` stands for `[`, `%28` for `(`, and so on. See `createRouteTree` for the precedence of the names, and `matchRoute` for how the paths match them.
 *
 * The matched file runs after the `_middleware` files of its folders, root first, and gets the `next` handler of the router. What they throw goes to the nearest `_error` file, conventionally made with `handleError`, which runs with a `next` handler that throws the error again. What that one throws goes to the next `_error` file up, and so on. Before running them, the router sets `request.params` to the values of the parameters, and `request.pathname` to the part of the URL path that a catch-all covers, such as `/a/b`, or to `""`, so that a catch-all can serve files with `exposeFolder`. It restores both before calling `next`, so that it can be mounted under `routeUrl`.
 *
 * When the route that owns the URL path lacks the method of the request, the middlewares of its folder run, then an `HTTPError` with a `405` status code and an `Allow` header is thrown. `HEAD` requests run the `GET` file when there is no `HEAD` file. When no route covers the URL path, the middlewares of the deepest folder that it reaches run, then its nearest `_404` file. Without `_404` file, the request goes to the next handler untouched, so a root `_404` file must come after the handlers of static files. A segment that is not valid percent-encoding throws an `HTTPError` with a `400` status code, after the middlewares of the root folder.
 *
 * @param entryList The modules of the route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions. Only the files named after HTTP methods, such as `GET.ts`, and the `_middleware`, `_error` and `_404` files are routed, so other files can sit next to them.
 * @param options The options.
 * @returns A handler.
 * @throws If the routes are invalid, as `createRouteTree` does.
 */
export function routeFolder(
  entryList: readonly RouteEntry[],
  options?: RouteFolderOptions,
): Handler {
  const root = createRouteTree(entryList.filter(isRoutedEntry), options);
  const handlerMap = new Map<RouteFile, Promise<Handler>>();
  const fileChainMap = new Map<RouteFile, Promise<Handler>>();
  const folderChainMap = new Map<RouteFolder, Promise<Handler>>();

  function loadHandler(file: RouteFile) {
    return cachedPromise(handlerMap, file, importHandler);
  }

  function loadFileChain(file: RouteFile) {
    return cachedPromise(fileChainMap, file, async (file) =>
      combine(
        ...(await Promise.all([
          ...middlewareListFromRouteFile(file).map(loadHandler),
          loadHandler(file),
        ])),
      ),
    );
  }

  function loadFolderChain(folder: RouteFolder) {
    return cachedPromise(folderChainMap, folder, async (folder) =>
      combine(
        ...(await Promise.all(
          middlewareListFromRouteFolder(folder).map(loadHandler),
        )),
      ),
    );
  }

  /**
   * Runs the `chain`, and hands what it throws to the `errorFile`, then what that one throws to the next one up, and so on.
   */
  async function runChain(
    request: Request,
    chain: () => Promise<Response>,
    errorFile: RouteFile | undefined,
  ): Promise<Response> {
    try {
      return await chain();
    } catch (error) {
      if (errorFile === undefined) {
        throw error;
      }
      const errorHandler = await loadHandler(errorFile);
      const parentFolder = errorFile.parent!.parent;
      return await runChain(
        request,
        async () =>
          await errorHandler(request, () => {
            throw error;
          }),
        parentFolder && errorHandlerFromRouteFolder(parentFolder),
      );
    }
  }

  return async function routeFolder(request, next) {
    if (!request.href) {
      setHref(request);
    }
    const pathname = request.pathname!;
    const match = matchRequest(root, pathname, request.method);
    if (
      match.status === 404 &&
      notFoundHandlerFromRouteFolder(match.folderList[0]!) === undefined
    ) {
      return await next(request);
    }
    const { params } = request;
    request.params = match.paramMap;
    request.pathname = catchAllPathname(pathname, match.paramMap);
    const restoringNext: NextHandler = (request) => {
      request.pathname = pathname;
      request.params = params;
      return next(request);
    };
    if (match.status === 200) {
      const { file } = match;
      return await runChain(
        request,
        async () => await (await loadFileChain(file))(request, restoringNext),
        errorHandlerFromRouteFile(file),
      );
    }
    const folder = match.folderList[0]!;
    return await runChain(
      request,
      async () => {
        const folderChain = await loadFolderChain(folder);
        if (match.status === 404) {
          const notFoundHandler = await loadHandler(
            notFoundHandlerFromRouteFolder(folder)!,
          );
          return await folderChain(request, (request) =>
            notFoundHandler(request, restoringNext),
          );
        }
        return await folderChain(request, () => {
          throw errorFromMatch(match);
        });
      },
      errorHandlerFromRouteFolder(folder),
    );
  };
}

const ROUTED_NAME_PATTERN = /^(?:[A-Z]+(?:-[A-Z]+)*|_middleware|_error|_404)$/;
const TRAILING_SLASH_PATTERN = /\/$/;

function isRoutedEntry({ path }: RouteEntry) {
  return ROUTED_NAME_PATTERN.test(baseNameFromPath(path));
}

async function importHandler(file: RouteFile): Promise<Handler> {
  const { default: handler } = (await file.module()) as { default?: unknown };
  if (typeof handler !== "function") {
    throw new Error(
      `The module of "${file.path}" does not export a handler by default`,
    );
  }
  return handler as Handler;
}

function cachedPromise<Key, Value>(
  map: Map<Key, Promise<Value>>,
  key: Key,
  load: (key: Key) => Promise<Value>,
): Promise<Value> {
  const cachedValue = map.get(key);
  if (cachedValue !== undefined) {
    return cachedValue;
  }
  const value = load(key);
  map.set(key, value);
  return value;
}

/**
 * Matches the `pathname` and the `method`, and the `GET` method for a `HEAD` one that the route lacks.
 */
function matchRequest(
  root: RouteFolder,
  pathname: string,
  method: string,
): RouteMatch {
  const match = matchRoute(root, pathname, method);
  if (match.status !== 405 || method !== "HEAD") {
    return match;
  }
  const getMatch = matchRoute(root, pathname, "GET");
  return getMatch.status === 200 ? getMatch : match;
}

/**
 * Returns the part of the `pathname` that the catch-all parameters of the `paramMap` cover, which ends the `pathname`, or `""` if there is none.
 */
function catchAllPathname(pathname: string, paramMap: RouteParamMap) {
  const segmentCount = Object.values(paramMap).reduce<number>(
    (count, value) =>
      typeof value === "string" ? count : count + value.length,
    0,
  );
  return segmentCount === 0
    ? ""
    : `/${pathname
        .replace(TRAILING_SLASH_PATTERN, "")
        .split("/")
        .slice(-segmentCount)
        .join("/")}`;
}

function errorFromMatch(match: Exclude<RouteMatch, { status: 200 }>) {
  if (match.status !== 405) {
    return new HTTPError(match.status);
  }
  const methodList = [
    ...new Set(match.folderList.flatMap(methodListFromRouteFolder)),
  ];
  if (methodList.includes("GET") && !methodList.includes("HEAD")) {
    methodList.push("HEAD");
  }
  return new HTTPError(405, undefined, { Allow: methodList.sort().join(", ") });
}
