# Serware

🔋 Basic server middelware for JavaScript engines.

### Features

- Fast
- Minimal abstraction over the native HTTP library
- Composable asynchronous handlers
- Simple URL and method-based routers
- File-system router, whose matching also runs in browsers
- Store-agnostic session handler
- File handlers and compression support
- Modern and flexible body parser

## Work-in-progress

⚠️ This project is under construction. Use it at your own risk.

### Roadmap

- Multipart and form parser
- Full test coverage
- TypeScript types
- Deno compatibility

## Installation

Install with the [Node Package Manager](https://www.npmjs.com/package/serware):

```bash
npm install serware
```

## Documentation

Documentation is generated [here](doc/README.md).

## File-system routing

[`routeFolder`](doc/functions/routeFolder.md) routes the requests to the modules of a folder: folders give the URL path, files named after HTTP methods answer the requests, and the `_middleware`, `_error` and `_404` files apply to their folder and its subfolders. Each module default-exports a handler.

```text
routes/
├── _middleware.ts        # Runs on all routes
├── _error.ts             # Answers what the routes throw, with handleError
├── health/
│   └── GET.ts            # GET /health
└── api/
    └── users/
        └── [id]/
            ├── GET.ts    # GET /api/users/42, with request.params.id
            └── PUT.ts    # PUT /api/users/42
```

List the folder with [`vite-plugin-module-list`](https://www.npmjs.com/package/vite-plugin-module-list), in `vite.config.ts`:

```ts
moduleList({
  mode: { dynamic: true, extension: true, language: "ts" },
  outputPath: resolve("src/server/routes.ts"),
  recursive: true,
  rootPath: resolve("src/server/routes"),
}),
```

Then route the requests with the list:

```ts
import {
  combine,
  routeFolder,
  writeBody,
  writeContentLength,
  writeHeaders,
} from "serware";

import routeList from "./routes.ts";

export const handler = combine(
  writeBody,
  writeHeaders,
  writeContentLength,
  routeFolder(routeList, { prefix: "routes/" }),
);
```

The documentation of `routeFolder` describes the other names, such as groups, optional parameters and catch-alls, and what runs on errors, on paths that no route covers, and on methods that a route lacks. The functions that build and match the routes, such as [`createRouteTree`](doc/functions/createRouteTree.md) and [`matchRoute`](doc/functions/matchRoute.md), import nothing from Node: `serware/routing` exports them for browsers, where a path leads to a page module.

## Demo

The demo is published on GitHub Pages at `https://nevoland.github.io/serware/`.

## Repository variables

The workflows read these variables:

- `BOT_CLIENT_ID`: Client identifier of the `nevoland` GitHub App, stored with its `BOT_PRIVATE_KEY` secret by `setup-github --bots` (see [Bots](https://github.com/nevoland/setup-github#bots)). Without it, Dependabot updates don't merge on their own, "Update Node" doesn't run, and releases use the workflow's token.
- `PACKAGE_REGISTRY`: Address of the registry that releases publish the package to: `https://registry.npmjs.org`. Unset by default, which turns [releases](CONTRIBUTING.md#automatic-release) off. Releases also need the `NPM_TOKEN` secret, unless "Publish release" is a trusted publisher of the package (see [Repository setup](CONTRIBUTING.md#repository-setup)).
- `SERVER_URL`: Address of the server that the demo calls. Unset by default, which calls `http://localhost:8080`. A manual run of "Publish demo" can override it with its `SERVER_URL` input.

Set `PACKAGE_REGISTRY` and `SERVER_URL` in the [`variables`](https://github.com/nevoland/setup-github#repository-settings) of `.github/repository-settings.json`, then run `npm run setup:github`: it deletes the repository variables that the file doesn't list, apart from the credentials of bots.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) describes how to set up, test and release this project, and the conventions its code follows.
