[**serware**](../README.md)

***

[serware](../README.md) / getAcceptedEncoding

# Function: getAcceptedEncoding()

> **getAcceptedEncoding**(`acceptEncoding?`): `"gzip"` \| `"br"` \| `undefined`

Defined in: [tools/getAcceptedEncoding.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/getAcceptedEncoding.ts#L7)

Returns the preferred compression encoding among the ones that the `acceptEncoding` header value lists: `gzip`, then `br`.

## Parameters

### acceptEncoding?

`string`

The value of the `Accept-Encoding` header.

## Returns

`"gzip"` \| `"br"` \| `undefined`

The accepted encoding, or `undefined` if none is supported.
