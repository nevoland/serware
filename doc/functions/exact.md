[**serware**](../README.md)

***

[serware](../README.md) / exact

# Function: exact()

> **exact**(`handler`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/exact.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/exact.ts#L10)

Calls the `handler` only if the URL path is fully routed, that is if `request.pathname` is empty. Otherwise, passes the request on to the next handler.

## Parameters

### handler

[`Handler`](../type-aliases/Handler.md)

The handler of the exact URL.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
