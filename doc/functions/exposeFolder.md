[**serware**](../README.md)

***

[serware](../README.md) / exposeFolder

# Function: exposeFolder()

> **exposeFolder**(`options`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/exposeFolder.ts:23](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/exposeFolder.ts#L23)

Responds with the file of the folder at `path` that the URL path designates, or passes the request on to the next handler if there is none.
The remaining part of the URL path to route, `request.pathname`, designates the file if it is set.

## Parameters

### options

[`ExposeFolderOptions`](../type-aliases/ExposeFolderOptions.md)

The options.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
