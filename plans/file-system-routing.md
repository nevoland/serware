# File-system routing

Plan for a serware handler that routes requests to the modules of a folder. Folders give the URL path, files named after HTTP methods answer the requests, and special files (`_middleware`, `_error`, `_404`) apply to their folder and its subfolders. The matching logic is shared with the frontend, where paths lead to page modules that default-export a component.

Status: implemented in serware, while the URL specifier option of `vite-plugin-module-list` waits for its release, and the frontend adapter for its own package. The [decisions](#decisions) are settled.

## Overview

- **Input: the module list.** `vite-plugin-module-list` lists the files of the folder, recursively, as `{ path, module }` entries, where `module()` imports the file. The router never reads the disk.
- **Built once: an ordered tree.** At start, the list becomes a tree of folders, whose children are sorted by precedence. Errors in the names, such as duplicate routes, throw at that point.
- **Matched in one walk.** The path is read one segment at a time, going down the first child of the current folder that fits. The backend matches `/path/${METHOD}`: the path leads to a folder, the method to one of its files.
- **Run as one chain.** The matched file runs after the `_middleware` files of its folders, combined with `combine`, and what they throw goes to the nearest `_error` file, then to the next ones up. A path that no route covers goes to `next` untouched.
- **Shared with the frontend.** Building and matching import nothing from Node, and are also exported as `serware/routing`. There, the last segment names a page file.

## Folder syntax

The reference tree, which becomes the doc comment of `routeFolder`:

```text
routes/
├── GET.ts                         # /
├── _middleware.ts                 # Runs on all routes
├── _error.ts                      # Fallback error handler
├── _404.ts                        # Global not-found
├── health/
│   └── GET.ts                     # /health
├── (internal)/
│   └── metrics/
│       └── GET.ts                 # /metrics
├── api/
│   ├── _middleware.ts             # Auth, rate limiting for /api/*
│   ├── _error.ts                  # API errors as JSON
│   └── users/
│       ├── GET.ts                 # /api/users
│       ├── POST.ts                # POST /api/users
│       └── [id]/
│           ├── GET.ts             # /api/users/:id
│           ├── PUT.ts             # PUT /api/users/:id
│           └── posts/
│               └── [postId]/
│                   └── GET.ts     # /api/users/:id/posts/:postId
├── files/
│   └── {[version]}/
│       └── {[...path]}/
│           └── GET.ts             # /files{/:version}?/:path*
├── posts/
│   └── [slug]_preview.html/
│       └── GET.ts                 # /posts/{:slug}_preview.html
├── tags/
│   └── %5Bspecial%5D/
│       └── GET.ts                 # /tags/[special]
└── {[locale]}/
    ├── _error.ts                  # Localized error pages
    └── about/
        └── GET.ts                 # {/:locale}?/about
```

| Name                  | Kind                | Shown as                | Matches                                                 |
| --------------------- | ------------------- | ----------------------- | ------------------------------------------------------- |
| `health`              | text                | `/health`               | the segment `health`, case-sensitive                    |
| `%5Bspecial%5D`       | text, escaped       | `/[special]`            | the segment `[special]`, sent raw or as `%5Bspecial%5D` |
| `(internal)`          | group               | nothing                 | no segment: it only groups files                        |
| `[id]`                | parameter           | `/:id`                  | any non-empty segment                                   |
| `[slug]_preview.html` | parameter with text | `/{:slug}_preview.html` | `hello_preview.html`, with `slug` set to `hello`        |
| `[...path]`           | catch-all           | `/:path+`               | one or more segments                                    |
| `{[locale]}`          | optional parameter  | `{/:locale}?`           | one segment, or none                                    |
| `{[...path]}`         | optional catch-all  | `/:path*`               | zero or more segments                                   |

Rules:

- **Files.** The base name, without its last extension, gives the role. On the backend, upper-case names are methods (`GET`, `POST`…), next to `_middleware`, `_error` and `_404`, and other files are ignored, so helpers and tests can sit next to the routes. On the frontend, every file is a page, named after the last segment of its paths (`about.tsx`, `[id].tsx`).
- **Brackets.** `[name]` can sit among literal text, while `[...name]`, `(name)` and `{…}` make the whole name, braces enclosing a text, parameter or catch-all name. Literal text is percent-decoded once the brackets are parsed, so `%5B` stands for `[`, `%28` for `(`, and so on.
- **Paths.** One trailing slash is ignored, segments are matched decoded, an encoded slash (`%2F`) stays inside its segment, and a segment that is not valid percent-encoding gets a 400.
- **Errors at start.** Building the tree throws, naming the files, for:
  - two files whose paths are the same without groups and extensions, such as `(public)/posts/GET.ts` and `(signed-in)/posts/GET.ts`, or `GET.ts` and `GET.js`;
  - two names with the same pattern but different parameter names at one level, such as `[id]/` and `[slug]/`;
  - a parameter name used twice along a path, or that is not a JavaScript identifier, such as `[post-id]`;
  - a catch-all folder with subfolders;
  - a bracket, brace or parenthesis out of place.

## Matching: `serware/routing`

Functions among the tools of serware, also exported by `serware/routing`, which imports no Node built-in (an override in `oxlint.config.ts` checks it):

```ts
type RouteEntry = { path: string; module: () => Promise<unknown> }; // Item of the module list

function createRouteTree(
  entryList: readonly RouteEntry[],
  options?: { prefix?: string },
): RouteFolder; // The root folder

function matchRoute(
  root: RouteFolder,
  path: string,
  method?: string,
): RouteMatch;

function middlewareListFromRouteFolder(
  folder: RouteFolder,
): readonly RouteFile[]; // `_middleware` files of the folder and its parents, root first
function middlewareListFromRouteFile(file: RouteFile): readonly RouteFile[]; // Those of its folder
function errorHandlerFromRouteFolder(
  folder: RouteFolder,
): RouteFile | undefined; // Nearest `_error` file, from the folder up
function errorHandlerFromRouteFile(file: RouteFile): RouteFile | undefined; // That of its folder
function notFoundHandlerFromRouteFolder(
  folder: RouteFolder,
): RouteFile | undefined; // Nearest `_404` file, from the folder up
function methodListFromRouteFolder(folder: RouteFolder): readonly string[]; // Methods that its files answer, such as `["GET", "PUT"]`
```

`prefix` strips the folder of the list (`"routes/"`). The list keeps the extensions, so that exactly one gets stripped: `[slug]_preview.html.tsx` is the page of `/{:slug}_preview.html`. The functions that read a folder or a file give files, which the router loads on first use.

### Building the tree

`createRouteTree` removes the groups from the paths of the list, then returns the root folder of the tree that they make. Each folder and file becomes a node, with its `path`, its `parent`, and a `match` compiled from its name. A folder keeps its `_middleware`, `_error` and `_404` files in `handlerMap`, and lists its subfolders and its other files in `childrenList`, sorted by precedence:

1. text, then optional text: `about`, `{admin}`;
2. parameter with text, most literal characters first, then its optional form: `[slug]_preview.html`, `{[slug]_preview.html}`;
3. parameter, then optional parameter: `[id]`, `{[locale]}`;
4. catch-all, then optional catch-all: `[...path]`, `{[...path]}`.

Groups thus only organize files: `(public)/posts/GET.ts` and `(signed-in)/posts/POST.ts` are both files of the folder `posts`, and a `_middleware.ts` in a group is that of its parent. Ties go by name, files first.

### Walking it

`matchRoute` reads the path one segment at a time, from the root. At each folder, it tests the segment against the `match` of each child, in order, and goes down the first that matches; a file must also end the path. A catch-all folder covers every remaining segment but the last, which names a file, and a catch-all file covers them all; each of these segments must pass its `match`. An optional name is tried with a segment, then without one, at its own rank: with `[page]/GET.ts` and `{[locale]}/about/GET.ts`, `/about` goes to `[page]`. The walk steps back only when a branch ends before the path does: with `users/me/GET.ts` and `users/[id]/posts/GET.ts`, `/users/me/posts` enters `me`, finds no `posts` there, and takes `me` as `id`. A match thus only tests the names along the path, whatever the number of routes. Parameter values are read from the named groups once the walk ends.

### Methods

With a method, as on the backend, the walk reads `/path/${METHOD}`: the path leads to a folder, and the method to one of its files. A folder holding method files is a route, and the first route that the walk reaches owns the path: when it lacks the method, the walk only goes on to the folders that make one route with it. If none of them has the method, the match is a 405 that lists them all, the first one first, even when another route has the method.

Folders make one route when their paths are the same once absent optional names are left out, whatever their parameter names, as `about/` and `{[locale]}/about/` for `/about`. A method that several of them have comes from the first in precedence order.

Without a method, as on the frontend, the last segment names a file, and steps back like the others.

### Not found

When nothing matches, the walk has entered every folder that the path reaches, and the match is a 404 that lists those it entered after the most segments, in the order of the walk, without those that hold another one. `/api/nope` gives `api`, then `{[locale]}`, which took `api` as `locale`; `/fr/nope` gives `{[locale]}`, with `locale` set to `fr`; and `/about/nope` gives `about` under an absent `{[locale]}`, without `{[locale]}` itself, which holds it. A path that no route covers thus costs a single walk.

### Examples

With the reference tree:

| Request                                          | Result                                                  |
| ------------------------------------------------ | ------------------------------------------------------- |
| `GET /metrics`                                   | `(internal)/metrics/GET.ts`                             |
| `GET /files`                                     | `files/{[version]}/{[...path]}/GET.ts`, `path`: `[]`    |
| `GET /files/v1/a/b`                              | the same, `version`: `"v1"`, `path`: `["a", "b"]`       |
| `GET /about`, `GET /fr/about`                    | `{[locale]}/about/GET.ts`, `locale` absent, then `"fr"` |
| `GET /posts/hello_preview.html`                  | `posts/[slug]_preview.html/GET.ts`, `slug`: `"hello"`   |
| `GET /tags/[special]`, `GET /tags/%5Bspecial%5D` | `tags/%5Bspecial%5D/GET.ts`                             |
| `GET /api/users/John%20Doe`                      | `api/users/[id]/GET.ts`, `id`: `"John Doe"`             |
| `DELETE /api/users/42`                           | a 405 with `Allow: GET, HEAD, PUT`                      |

With other files:

| Files                                                | Request                | Result                                                                    |
| ---------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------- |
| `about/POST.ts`, `{[locale]}/about/GET.ts`           | `GET /about`           | `{[locale]}/about/GET.ts`: both folders make the route of `/about`        |
| `about/POST.ts`, `{[locale]}/about/GET.ts`           | `POST /fr/about`       | a 405 with `Allow: GET, HEAD`                                             |
| `about/POST.ts`, `{[locale]}/about/GET.ts`           | `DELETE /about`        | a 405 with `Allow: GET, HEAD, POST`, from both folders                    |
| `about/GET.ts`, `{[locale]}/about/GET.ts`            | `GET /about`           | `about/GET.ts`, the first, while `GET /fr/about` runs the other           |
| `(public)/posts/GET.ts`, `(signed-in)/posts/POST.ts` | `DELETE /posts`        | a 405 with `Allow: GET, HEAD, POST`: both files are in the folder `posts` |
| `api/users/me/GET.ts`, `api/users/[id]/DELETE.ts`    | `DELETE /api/users/me` | a 405 with `Allow: GET, HEAD`: the route `me` owns the path               |
| `[page]/POST.ts`, `{[locale]}/about/GET.ts`          | `GET /about`           | a 405 with `Allow: POST`: the route `[page]` comes first                  |

### Types

```ts
type RouteMatch =
  | { status: 200; file: RouteFile; paramMap: RouteParamMap } // The file that answers
  | {
      status: 400 | 404 | 405;
      folderList: readonly RouteFolder[]; // 405: the folders of the route, the one that owns the path first; 404: the deepest folders that the path reaches, without those that hold another one; 400: the root folder
      paramMap: RouteParamMap;
    };

type RouteParamMap = Record<string, string | readonly string[]>; // Decoded values: a list for a catch-all, empty when absent, and no key for other absent optional names

type RouteNode = {
  path: string; // Without groups, such as `api/users` or `api/users/GET.ts`
  parent: RouteFolder | undefined; // None for the root folder
  match: RegExp; // Tests a decoded segment, with a named group per parameter: `/^about$/`, `/^(?<slug>.+)_preview\.html$/`
};

type RouteFile = RouteNode & {
  module: () => Promise<unknown>;
};

type RouteFolder = RouteNode & {
  childrenList: readonly (RouteFolder | RouteFile)[]; // Subfolders and other files, sorted by precedence
  handlerMap: Record<string, RouteFile>; // Its `_middleware`, `_error` and `_404` files, by name without extension
};
```

`status` tells a 405 from a 404, whose folders can be routes, as `[id]/` for `/api/users/42/nope`. In both, the router runs the chain of the first folder, whose parameters `paramMap` holds, and the list helps suggest methods or endpoints.

## Serware handler: `routeFolder`

```ts
import routeList from "./routes.ts"; // Written by vite-plugin-module-list

export const serware = onUse(
  combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    routeFolder(routeList, { prefix: "routes/" }),
  ),
);
```

`routeFolder` builds the tree from the method files and the `_middleware`, `_error` and `_404` files of the list, then matches the `pathname` and `method` of each request:

- **200**: the router runs `combine(...middlewareList, file)`, with the middlewares of the folders of the file from `middlewareListFromRouteFile`, root first, absent optional folders included. The file gets the `next` of the router. What the chain throws goes to the nearest `_error.ts`, from `errorHandlerFromRouteFile`, and what that one throws goes to the next one up, from `errorHandlerFromRouteFolder` on the parent of its folder, and so on. Each is a serware `Handler`, conventionally `handleError({ callback })`, run with a `next` that throws the error again, and loaded on its first error.
- **405**: for `HEAD`, the router matches again with `GET`, since Node drops the body of `HEAD` responses. Otherwise, the middlewares of the first folder run, from `middlewareListFromRouteFolder`, then a throw of `HTTPError(405)`, whose `Allow` header lists the methods of all the folders, from `methodListFromRouteFolder`, with `HEAD` when there is `GET`. Errors go to the `_error.ts` files in the same way, from `errorHandlerFromRouteFolder`.
- **404**: the middlewares of the first folder run, then `notFoundHandlerFromRouteFolder`, its nearest `_404.ts`, with errors going to the `_error.ts` files in the same way. `/api/nope` runs the root and `api` middlewares, then the root `_404.ts`, whose `HTTPError(404)` gets answered in JSON by `api/_error.ts`. Without a `_404.ts`, the router calls `next` untouched, so the frontend server or the static files behind it answer. A root `_404.ts` covers every path, so the router must then come after them.

Modules load on first use, and the combined handlers are kept per file and per folder. Before running a chain, the router sets `request.params`, and sets `request.pathname` to the segments of the catch-all, `/a/b` when `path` is `["a", "b"]`, or to `""` without one, so that `files/{[version]}/{[...path]}/GET.ts` can default-export `exposeFolder({ path })`. It restores both before calling `next`, so it can be mounted under `routeUrl`. Code that must run on every request, routed or not, goes before the router, not in `routes/_middleware.ts`.

Changes to existing modules:

- `lib/types/Request.ts`: the `params` property, rather than `matches`, which holds the raw groups of `matchUrl`.
- `lib/errors/HTTPError.ts`: optional `headers`, which `handleError` sets, for `Allow`, or for `WWW-Authenticate` and `Retry-After` thrown by a middleware.
- `package.json`: `exports` as a map with `"."` and `"./routing"`.
- `oxlint.config.ts`: the import restriction of the routing functions.

## Frontend

The same functions serve a frontend router, called without a method: the last segment names a page file, and steps back like the others, so with `docs/guide/intro.tsx` and `docs/[...slug].tsx`, `/docs/guide/setup` goes to the catch-all. Pages are named after the last segment of their paths, as `pages/A.tsx` in the demo of `vite-plugin-module-list`, with no layout, helper or index file, and `/` renders a default component given to the adapter.

```tsx
import { createRouteTree, matchRoute } from "serware/routing";

import pageList from "./pages.ts"; // Dynamic and recursive list, with extensions

const root = createRouteTree(pageList, { prefix: "pages/" });

function resolvePage(pathname: string) {
  // `/`: the default component given to the adapter
  const match = matchRoute(root, pathname);
  // 200: `lazy` of `match.file.module`, with `match.paramMap`
}
```

| Page file                  | Paths                              |
| -------------------------- | ---------------------------------- |
| `pages/about.tsx`          | `/about`                           |
| `pages/users/[id].tsx`     | `/users/42`                        |
| `pages/docs/[...slug].tsx` | `/docs/guide`, `/docs/guide/setup` |

Each `import()` becomes its own chunk, so pages load on demand. The browser checks of the adapter belong in the Playwright specs of the package that hosts it.

## Module list

The server routes get their list like the other folders of serware:

```ts
moduleList({
  mode: { dynamic: true, extension: true, language: "ts" },
  outputPath: resolve("src/server/routes.ts"),
  recursive: true,
  rootPath: resolve("src/server/routes"),
}),
```

One change is needed in the plugin. Node resolves import specifiers as URLs, so it reads `./routes/%5Bspecial%5D/GET.js` as `./routes/[special]/GET.js` and silently loads another route, while Vite and Vitest load the right file. The plugin needs an option that writes specifiers as URLs (`%` as `%25`, `#` as `%23`, `?` as `%3F`), for lists that Node loads without a bundler, while lists for Vite keep today's output. Its test must load a written list in a plain `node` process, since Vitest resolves like Vite.

## Decisions

1. **Catch-alls.** `[...path]` matches one or more segments and `{[...path]}` zero or more, so braces alone mark what is optional, as `[[...slug]]` in Next.js. The reference tree uses `{[...path]}`, so that `/files` matches.
2. **Methods.** The backend matches `/path/${METHOD}`, and the first route that the path reaches owns it: a method it lacks gets a 405, as in Next.js and SvelteKit. Groups and absent optional names do not split a route: `(public)/posts/GET.ts` and `(signed-in)/posts/POST.ts` make one route, and so do `about/POST.ts` and `{[locale]}/about/GET.ts` for `/about`. Two files for one method whose paths only differ by groups throw at start, and other overlaps go to the first in precedence order, as `about/GET.ts` before `{[locale]}/about/GET.ts`. Rejected: selecting by method, as Express does, where `DELETE /api/users/me` would reach `[id]/DELETE.ts`.
3. **Unmatched paths.** The router only takes the paths that a route or a `_404.ts` covers, and hands the others to `next` without running any middleware.
4. **`_error.ts`.** A full `Handler`, conventionally `handleError({ callback })`, which the router runs with a `next` that throws the error, so that serware handlers fit as they are. What it throws goes to the next `_error.ts` up. Rejected: a callback that takes the error, as `(request, error, next)`.
5. **Home.** The architecture of serware stays as it is: the routing functions are tools like the others, and `package.json` adds a second entry point, `serware/routing`.
6. **Frontend pages.** A page is named after the last segment of its paths (`about.tsx`), with no layout, helper or index file, and `/` renders a default component given to the adapter.
7. **Optional names.** An optional name is compared with the other names at its level, kind for kind, and comes right after the same kind without braces: `{admin}` after `admin` but before `[page]`, `{[locale]}` after `[page]`. Rejected: an absent optional folder being transparent, as SvelteKit sorts `x/[[y]]/z` like `x/z`.
8. **Matcher.** One walk down the tree of folders, built once, each child testing a segment with its own `match`. Rejected: a list of patterns sorted by precedence and tested one by one, as with `URLPattern` or `path-to-regexp`, whose cost grows with the number of routes; and a walk that never steps back, whose tree can grow exponentially with the parameters along a path.

## Implementation steps

1. **Core**, in `lib/tools/` and `lib/types/`: `createRouteTree`, `matchRoute`, the functions that read a folder or a file, their types, `lib/routing.ts`, the `exports` map and the import restriction. Vitest tests build in-memory lists, with no files, and check the examples above, a page list, and each error at start.
2. **Handler**: `routeFolder`, `request.params`, and the `HTTPError` headers in `handleError`. Tests with `ask` cover the middleware order, files of several groups in one folder, parameters seen by middlewares, a catch-all served by `exposeFolder`, errors handed from one `_error.ts` to the next, the `_404` scopes, the 405 and `HEAD`, the hand-over to `next`, mounting under `routeUrl`, and modules loaded once.
3. **Plugin**: the URL specifier option of `vite-plugin-module-list`, tested in a plain `node` process, released as a minor version.
4. **Demo**: a route under `src/server/routes/` replaces the `routeUrl` of `src/server/middlewares/serware.ts`, with its module list in `vite.config.ts`.
5. **Documentation**: the reference tree as the doc comment of `routeFolder`, the README, and `npm run build:doc`.

The frontend adapter follows, in its own package, with Playwright specs.

## Later

- Parameter types generated from the folder names.
- Building a path from a route and its parameters, for links and redirects.
- The matched pattern on the request, for logs and metrics.
- Loading every module at start, to fail fast.
- Indexing the text names of a folder, for folders with many children.
- Automatic `OPTIONS` responses.
- Optional parts inside a name, such as `report{-[year]}.pdf`.
- Private folders, such as `_components/`.
