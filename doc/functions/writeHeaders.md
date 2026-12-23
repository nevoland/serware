[**serware**](../README.md)

***

[serware](../README.md) / writeHeaders

# Function: writeHeaders()

> **writeHeaders**(`request`, `next`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/writeHeaders.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/writeHeaders.ts#L12)

Writes the status line and the headers of the response that the next handlers return, unless they are already sent. The status code defaults to `200`.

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
