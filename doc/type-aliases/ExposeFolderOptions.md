[**serware**](../README.md)

***

[serware](../README.md) / ExposeFolderOptions

# Type Alias: ExposeFolderOptions

> **ExposeFolderOptions** = `object`

Defined in: [types/ExposeFolderOptions.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L7)

Options of the `exposeFolder` handler.

## Properties

### compressibleContentTypes?

> `optional` **compressibleContentTypes?**: `Readonly`\<`Record`\<`string`, `boolean`\>\>

Defined in: [types/ExposeFolderOptions.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L11)

Content types of the files to look for a compressed version of, such as `file.json.gzip` for `file.json`, in the encodings that the client accepts. Defaults to `COMPRESSIBLE_CONTENT_TYPES`.

***

### getContentType?

> `optional` **getContentType?**: (`path`) => `string` \| `false`

Defined in: [types/ExposeFolderOptions.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L15)

Returns the content type of the file at `path`, or `false` if it is unknown. Defaults to `lookup` of `mime-types`.

#### Parameters

##### path

`string`

#### Returns

`string` \| `false`

***

### index?

> `optional` **index?**: (`path`, `request`) => [`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [types/ExposeFolderOptions.ts:19](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L19)

Returns the response to a request of the folder at `path`. Requests of folders are passed on to the next handler if it is not set.

#### Parameters

##### path

`string`

##### request

[`Request`](../interfaces/Request.md)

#### Returns

[`Response`](../interfaces/Response.md) \| `Promise`\<[`Response`](../interfaces/Response.md)\>

***

### isImmutable?

> `optional` **isImmutable?**: (`path`) => `boolean`

Defined in: [types/ExposeFolderOptions.ts:23](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L23)

Returns `true` if the file at `path` never changes, so that clients can cache it for `maxAge` seconds. Defaults to always returning `false`.

#### Parameters

##### path

`string`

#### Returns

`boolean`

***

### lastModified?

> `optional` **lastModified?**: `boolean`

Defined in: [types/ExposeFolderOptions.ts:27](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L27)

If `true`, which is the default, sets the `Last-Modified` header of the files that are not immutable, and responds with a `304 Not Modified` status if the file did not change since the date of the `If-Modified-Since` header. Otherwise, tells the clients not to store them.

***

### maxAge?

> `optional` **maxAge?**: `number`

Defined in: [types/ExposeFolderOptions.ts:31](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L31)

Duration, in seconds, during which clients can cache immutable files. Defaults to one year.

***

### path

> **path**: `string`

Defined in: [types/ExposeFolderOptions.ts:35](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ExposeFolderOptions.ts#L35)

Path of the folder.
