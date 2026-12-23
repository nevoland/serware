[**serware**](../README.md)

***

[serware](../README.md) / isCompressible

# Function: isCompressible()

> **isCompressible**(`request`): `boolean`

Defined in: [tools/isCompressible.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/isCompressible.ts#L10)

Returns `true` if the `Accept-Encoding` header of the `request` lists a supported compression encoding.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

## Returns

`boolean`

`true` if the response can be compressed.
