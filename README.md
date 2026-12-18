# Serware

🔋 Basic server middelware for JavaScript engines.

### Features

- Fast
- Minimal abstraction over the native HTTP library
- Composable asynchronous handlers
- Simple URL and method-based routers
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
