[**serware**](../README.md)

***

[serware](../README.md) / withContentType

# Function: withContentType()

> **withContentType**(`contentType`, `body?`, `options?`): [`RespondOptions`](../type-aliases/RespondOptions.md)

Defined in: [responses/withContentType.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/responses/withContentType.ts#L12)

Returns the response `options` with the `body`, and with the `Content-Type` header set to `contentType`.

## Parameters

### contentType

`string`

The value of the `Content-Type` header.

### body?

[`Body`](../type-aliases/Body.md)

The body of the response.

### options?

[`RespondOptions`](../type-aliases/RespondOptions.md) \| `null`

The other response options, if any.

## Returns

[`RespondOptions`](../type-aliases/RespondOptions.md)

The response options, to pass to `request.respond`.
