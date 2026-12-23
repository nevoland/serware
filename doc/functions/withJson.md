[**serware**](../README.md)

***

[serware](../README.md) / withJson

# Function: withJson()

> **withJson**(`body`, `options?`): [`RespondOptions`](../type-aliases/RespondOptions.md)

Defined in: [responses/withJson.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/responses/withJson.ts#L13)

Returns the response `options` with the `body` serialized in JSON, and with the `Content-Type` header set to `application/json`.

## Parameters

### body

`unknown`

The value to serialize in JSON.

### options?

[`RespondOptions`](../type-aliases/RespondOptions.md) \| `null`

The other response options, if any.

## Returns

[`RespondOptions`](../type-aliases/RespondOptions.md)

The response options, to pass to `request.respond`.
