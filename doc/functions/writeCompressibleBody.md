[**serware**](../README.md)

***

[serware](../README.md) / writeCompressibleBody

# Function: writeCompressibleBody()

> **writeCompressibleBody**(`request`, `next`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/writeCompressibleBody.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/writeCompressibleBody.ts#L16)

Writes the body of the response that the next handlers return, through `response.tube` if it is set, unless the response has already ended.
If `response.compress` is `true`, the body is compressed with the encoding of the `Content-Encoding` header, if it is supported.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### next

[`NextHandler`](../type-aliases/NextHandler.md)

The next handler.

## Returns

`Promise`\<[`Response`](../interfaces/Response.md)\>

The response, once its body is written.
