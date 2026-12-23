[**serware**](../README.md)

***

[serware](../README.md) / ConnectMiddleware

# Type Alias: ConnectMiddleware

> **ConnectMiddleware** = (`request`, `response`, `next`) => `unknown`

Defined in: [types/ConnectMiddleware.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ConnectMiddleware.ts#L7)

Middleware of the [`connect`](https://github.com/senchalabs/connect) API, also used by Express. It handles the `request` by writing the `response`, or calls `next` to pass it on, with an error if it failed.

## Parameters

### request

[`Request`](../interfaces/Request.md)

### response

[`Response`](../interfaces/Response.md)

### next

(`error?`) => `void`

## Returns

`unknown`
