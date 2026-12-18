[**serware**](../README.md)

***

[serware](../README.md) / parseBodyJson

# Function: parseBodyJson()

> **parseBodyJson**(`request`, `limit?`): `Promise`\<`unknown`\>

Defined in: [tools/parseBodyJson.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/parseBodyJson.ts#L17)

Reads the JSON content of the `request`, decompressed according to its `Content-Encoding` header and decoded with the character encoding of its `Content-Type` header, and resolves with its parsed value.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### limit?

`number` \| `null`

The maximum length of the content, in bytes, if any.

## Returns

`Promise`\<`unknown`\>

A promise that resolves with the parsed value.

## Throws

An `HTTPError` with the `400` status code if the content is not valid JSON, or the errors that `decompress` and `parseBody` throw.
