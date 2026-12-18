[**serware**](../README.md)

***

[serware](../README.md) / withText

# Function: withText()

> **withText**(`body`, `options?`): [`RespondOptions`](../type-aliases/RespondOptions.md)

Defined in: [responses/withText.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/responses/withText.ts#L11)

Returns the response `options` with the plain text `body`, and with the `Content-Type` header set to `text/plain`.

## Parameters

### body

[`Body`](../type-aliases/Body.md)

The plain text body of the response.

### options?

[`RespondOptions`](../type-aliases/RespondOptions.md) \| `null`

The other response options, if any.

## Returns

[`RespondOptions`](../type-aliases/RespondOptions.md)

The response options, to pass to `request.respond`.
