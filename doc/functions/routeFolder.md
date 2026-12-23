[**serware**](../README.md)

***

[serware](../README.md) / routeFolder

# Function: routeFolder()

> **routeFolder**(`entryList`, `options?`): [`Handler`](../type-aliases/Handler.md)

Defined in: handlers/routeFolder.ts:89

Routes the requests to the modules of a route folder, as listed by `vite-plugin-module-list`: folders give the URL path, files named after HTTP methods answer the requests, and the `_middleware`, `_error` and `_404` files apply to their folder and its subfolders. Each module default-exports a handler, and is loaded on first use.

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

| Name                  | Kind                | Matches                                                 |
| --------------------- | ------------------- | ------------------------------------------------------- |
| `health`              | text                | the segment `health`, case-sensitive                    |
| `%5Bspecial%5D`       | text, escaped       | the segment `[special]`, sent raw or as `%5Bspecial%5D` |
| `(internal)`          | group               | no segment: it only groups files                        |
| `[id]`                | parameter           | any non-empty segment                                   |
| `[slug]_preview.html` | parameter with text | `hello_preview.html`, with `slug` set to `hello`        |
| `[...path]`           | catch-all           | one or more segments                                    |
| `{[locale]}`          | optional parameter  | one segment, or none                                    |
| `{[...path]}`         | optional catch-all  | zero or more segments                                   |

Literal text is percent-decoded once the brackets are parsed, so `%5B` stands for `[`, `%28` for `(`, and so on. See `createRouteTree` for the precedence of the names, and `matchRoute` for how the paths match them.

The matched file runs after the `_middleware` files of its folders, root first, and gets the `next` handler of the router. What they throw goes to the nearest `_error` file, conventionally made with `handleError`, which runs with a `next` handler that throws the error again. What that one throws goes to the next `_error` file up, and so on. Before running them, the router sets `request.params` to the values of the parameters, and `request.pathname` to the part of the URL path that a catch-all covers, such as `/a/b`, or to `""`, so that a catch-all can serve files with `exposeFolder`. It restores both before calling `next`, so that it can be mounted under `routeUrl`.

When the route that owns the URL path lacks the method of the request, the middlewares of its folder run, then an `HTTPError` with a `405` status code and an `Allow` header is thrown. `HEAD` requests run the `GET` file when there is no `HEAD` file. When no route covers the URL path, the middlewares of the deepest folder that it reaches run, then its nearest `_404` file. Without `_404` file, the request goes to the next handler untouched, so a root `_404` file must come after the handlers of static files. A segment that is not valid percent-encoding throws an `HTTPError` with a `400` status code, after the middlewares of the root folder.

## Parameters

### entryList

readonly [`RouteEntry`](../type-aliases/RouteEntry.md)[]

The modules of the route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions. Only the files named after HTTP methods, such as `GET.ts`, and the `_middleware`, `_error` and `_404` files are routed, so other files can sit next to them.

### options?

[`CreateRouteTreeOptions`](../type-aliases/CreateRouteTreeOptions.md)

The options.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.

## Throws

If the routes are invalid, as `createRouteTree` does.
