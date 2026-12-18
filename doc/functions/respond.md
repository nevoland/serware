[**serware**](../README.md)

***

[serware](../README.md) / respond

# Function: respond()

> **respond**(`response`, `options`): [`Response`](../interfaces/Response.md)

Defined in: [tools/respond.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/respond.ts#L10)

Applies the `options` to the `response`: sets its status code, its headers, its body, and its character encoding.

## Parameters

### response

[`Response`](../interfaces/Response.md)

The response to change.

### options

[`RespondOptions`](../type-aliases/RespondOptions.md)

The changes to apply.

## Returns

[`Response`](../interfaces/Response.md)

The `response`.
