[**serware**](../README.md)

***

[serware](../README.md) / writeContentEncoding

# Function: writeContentEncoding()

> **writeContentEncoding**(`request`, `next`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/writeContentEncoding.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/writeContentEncoding.ts#L12)

Sets the `Content-Encoding` header of the response that the next handlers return to the preferred compression encoding that the client accepts, if `response.compress` is `true` and the header is not set yet.
If the client accepts no compression encoding, it sets `response.compress` to `false`.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### next

[`NextHandler`](../type-aliases/NextHandler.md)

The next handler.

## Returns

`Promise`\<[`Response`](../interfaces/Response.md)\>

The response.
