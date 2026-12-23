[**serware**](../README.md)

***

[serware](../README.md) / routeUrl

# Function: routeUrl()

> **routeUrl**(`routes`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/routeUrl.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/routeUrl.ts#L13)

Calls the handler of the longest route that the URL path starts with, if any, with `request.pathname` set to the rest of the URL path. Otherwise, passes the request on to the next handler.
The part of the URL path to route is `request.pathname`, which is set from the request URL if it is not set yet.

## Parameters

### routes

`Readonly`\<`Record`\<`string`, [`Handler`](../type-aliases/Handler.md)\>\>

The handlers, by route, such as `/users`.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
