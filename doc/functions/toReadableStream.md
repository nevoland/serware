[**serware**](../README.md)

***

[serware](../README.md) / toReadableStream

# Function: toReadableStream()

> **toReadableStream**(`value`, `charset?`): `ReadableStream`

Defined in: [tools/toReadableStream.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/toReadableStream.ts#L16)

Returns a readable stream of the `value`: the `value` itself if it is a stream, or a stream of the buffer, the string, or the chunks of the iterable that it is.

## Parameters

### value

[`Body`](../type-aliases/Body.md)

The body to stream.

### charset?

`BufferEncoding` \| `null`

The character encoding of the strings. `null` or `undefined` stand for the default one, UTF-8.

## Returns

`ReadableStream`

The readable stream.
