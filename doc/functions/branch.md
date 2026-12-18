[**serware**](../README.md)

***

[serware](../README.md) / branch

# Function: branch()

> **branch**(`condition`, `left`, `right?`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/branch.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/branch.ts#L11)

Calls the `left` handler if `condition` returns `true` for the request, or the `right` handler otherwise.

## Parameters

### condition

(`request`) => `boolean` \| `Promise`\<`boolean`\>

Returns, or resolves with, `true` if the `left` handler handles the request.

### left

[`Handler`](../type-aliases/Handler.md)

The handler of the requests that meet the `condition`.

### right?

[`Handler`](../type-aliases/Handler.md) = `identity`

The handler of the other requests. Defaults to passing them on to the next handler.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
