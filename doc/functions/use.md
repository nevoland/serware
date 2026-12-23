[**serware**](../README.md)

***

[serware](../README.md) / use

# Function: use()

> **use**(`handler`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/use.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/use.ts#L10)

Adapts the `connect`-like `handler`, such as an Express middleware, to a handler.
The request is passed on to the next handler if the `handler` calls its `next` callback without error. Otherwise, it responds with the response of the request once the `handler` returns a value other than `undefined`, or once the promise it returns resolves.

## Parameters

### handler

[`ConnectMiddleware`](../type-aliases/ConnectMiddleware.md)

The `connect`-like handler.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
