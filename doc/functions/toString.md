[**serware**](../README.md)

***

[serware](../README.md) / toString

# Function: toString()

> **toString**(`value`, `charset?`): `Promise`\<`string` \| `undefined`\>

Defined in: [tools/toString.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/toString.ts#L16)

Resolves with the `value` as a string: the `value` itself if it is a string, or the content of the buffer or the stream that it is, decoded with the `charset`.

## Parameters

### value

`unknown`

The value to convert.

### charset?

`BufferEncoding` = `"utf8"`

The character encoding of the buffer or the stream. Defaults to `utf8`.

## Returns

`Promise`\<`string` \| `undefined`\>

A promise that resolves with the string, or with `undefined` if the `value` is not a string, a buffer, or a stream.
