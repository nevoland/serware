[**serware**](../README.md)

***

[serware](../README.md) / writeContentLength

# Function: writeContentLength()

> **writeContentLength**(`request`, `next`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/writeContentLength.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/writeContentLength.ts#L16)

Sets the `Content-Length` header of the response that the next handlers return, if it is not set yet, the body is a string or a buffer, and it is not compressed. It is set to `0` if there is no body.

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
