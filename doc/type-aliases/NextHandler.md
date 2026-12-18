[**serware**](../README.md)

***

[serware](../README.md) / NextHandler

# Type Alias: NextHandler

> **NextHandler** = (`request`) => [`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [types/NextHandler.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/NextHandler.ts#L7)

Hands the `request` over to the next handler and returns its response, or a promise that resolves with it.

## Parameters

### request

[`Request`](../interfaces/Request.md)

## Returns

[`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>
