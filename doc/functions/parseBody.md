[**serware**](../README.md)

***

[serware](../README.md) / parseBody

# Function: parseBody()

## Call Signature

> **parseBody**(`request`, `encoding`, `contentLength?`, `limit?`): `Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

Defined in: [tools/parseBody.ts:22](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/parseBody.ts#L22)

Reads the whole content of the `request` stream, and resolves with it as a string decoded with the `encoding`, or as a buffer if the `encoding` is `null` or empty.

### Parameters

#### request

`Readable`

The stream to read, such as a request.

#### encoding

`""` \| `null`

The character encoding of the content. Defaults to `utf8`.

#### contentLength?

`number` \| `null`

The expected length of the content, in bytes, if known.

#### limit?

`number` \| `null`

The maximum length of the content, in bytes, if any.

### Returns

`Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

A promise that resolves with the content.

### Throws

An `HTTPError` with the `413` status code if the content is longer than the `limit`, with the `400` status code if its length differs from the `contentLength` or if the request is aborted, or with the `415` status code if the `encoding` is not supported.

## Call Signature

> **parseBody**(`request`, `encoding?`, `contentLength?`, `limit?`): `Promise`\<`string`\>

Defined in: [tools/parseBody.ts:28](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/parseBody.ts#L28)

Reads the whole content of the `request` stream, and resolves with it as a string decoded with the `encoding`, or as a buffer if the `encoding` is `null` or empty.

### Parameters

#### request

`Readable`

The stream to read, such as a request.

#### encoding?

`string`

The character encoding of the content. Defaults to `utf8`.

#### contentLength?

`number` \| `null`

The expected length of the content, in bytes, if known.

#### limit?

`number` \| `null`

The maximum length of the content, in bytes, if any.

### Returns

`Promise`\<`string`\>

A promise that resolves with the content.

### Throws

An `HTTPError` with the `413` status code if the content is longer than the `limit`, with the `400` status code if its length differs from the `contentLength` or if the request is aborted, or with the `415` status code if the `encoding` is not supported.

## Call Signature

> **parseBody**(`request`, `encoding?`, `contentLength?`, `limit?`): `Promise`\<`string` \| `Buffer`\<`ArrayBufferLike`\>\>

Defined in: [tools/parseBody.ts:34](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/parseBody.ts#L34)

Reads the whole content of the `request` stream, and resolves with it as a string decoded with the `encoding`, or as a buffer if the `encoding` is `null` or empty.

### Parameters

#### request

`Readable`

The stream to read, such as a request.

#### encoding?

`string` \| `null`

The character encoding of the content. Defaults to `utf8`.

#### contentLength?

`number` \| `null`

The expected length of the content, in bytes, if known.

#### limit?

`number` \| `null`

The maximum length of the content, in bytes, if any.

### Returns

`Promise`\<`string` \| `Buffer`\<`ArrayBufferLike`\>\>

A promise that resolves with the content.

### Throws

An `HTTPError` with the `413` status code if the content is longer than the `limit`, with the `400` status code if its length differs from the `contentLength` or if the request is aborted, or with the `415` status code if the `encoding` is not supported.
