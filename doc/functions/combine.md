[**serware**](../README.md)

***

[serware](../README.md) / combine

# Function: combine()

> **combine**(...`handlers`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/combine.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/combine.ts#L10)

Combines the `handlers` into a handler that calls them in order: each handler gets a `next` handler that calls the following one, and the last one gets the `next` handler of the combined handler.

## Parameters

### handlers

...[`Handler`](../type-aliases/Handler.md)[]

The handlers to combine.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
