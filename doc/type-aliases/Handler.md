[**serware**](../README.md)

***

[serware](../README.md) / Handler

# Type Alias: Handler

> **Handler** = (`request`, `next`) => [`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [types/Handler.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Handler.ts#L8)

Handles the `request` and returns its response, or a promise that resolves with it. It can get the response from the `next` handler.

## Parameters

### request

[`Request`](../interfaces/Request.md)

### next

[`NextHandler`](NextHandler.md)

## Returns

[`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>
