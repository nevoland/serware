[**serware**](../README.md)

***

[serware](../README.md) / withHtml

# Function: withHtml()

> **withHtml**(`body`, `options?`): [`RespondOptions`](../type-aliases/RespondOptions.md)

Defined in: [responses/withHtml.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/responses/withHtml.ts#L11)

Returns the response `options` with the HTML `body`, and with the `Content-Type` header set to `text/html`.

## Parameters

### body

[`Body`](../type-aliases/Body.md)

The HTML body of the response.

### options?

[`RespondOptions`](../type-aliases/RespondOptions.md) \| `null`

The other response options, if any.

## Returns

[`RespondOptions`](../type-aliases/RespondOptions.md)

The response options, to pass to `request.respond`.
