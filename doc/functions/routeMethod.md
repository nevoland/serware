[**serware**](../README.md)

***

[serware](../README.md) / routeMethod

# Function: routeMethod()

> **routeMethod**(`routes`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/routeMethod.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/routeMethod.ts#L9)

Calls the handler of the request method, if any. Otherwise, passes the request on to the next handler.

## Parameters

### routes

`Readonly`\<`Record`\<`string`, [`Handler`](../type-aliases/Handler.md)\>\>

The handlers, by request method, such as `GET`.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
