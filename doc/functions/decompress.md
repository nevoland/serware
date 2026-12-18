[**serware**](../README.md)

***

[serware](../README.md) / decompress

# Function: decompress()

> **decompress**(`stream`, `encoding?`, `options?`): `Readable`

Defined in: [tools/decompress.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/decompress.ts#L17)

Returns a stream of the decompressed content of the `stream`, according to its content `encoding`.

## Parameters

### stream

`Readable`

The stream to decompress, such as a request.

### encoding?

`string` = `"identity"`

The content encoding of the `stream`, such as the value of the `Content-Encoding` header. Defaults to `identity`, for which the `stream` is returned as it is.

### options?

`ZlibOptions`

The options of the decompression.

## Returns

`Readable`

The stream of the decompressed content.

## Throws

An `HTTPError` with the `415` status code if the `encoding` is not supported.
