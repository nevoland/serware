[**serware**](../README.md)

***

[serware](../README.md) / RespondOptions

# Type Alias: RespondOptions

> **RespondOptions** = `object`

Defined in: [types/RespondOptions.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L7)

Changes to apply to a response.

## Properties

### body?

> `optional` **body?**: [`Body`](Body.md)

Defined in: [types/RespondOptions.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L11)

Body of the response.

***

### charset?

> `optional` **charset?**: `BufferEncoding` \| `null`

Defined in: [types/RespondOptions.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L15)

Character encoding of the body, if it is a string. `null` stands for the default one, UTF-8.

***

### headers?

> `optional` **headers?**: [`HeaderMap`](HeaderMap.md)

Defined in: [types/RespondOptions.ts:19](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L19)

Headers to set.

***

### status?

> `optional` **status?**: `number`

Defined in: [types/RespondOptions.ts:23](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L23)

Status code, used if `statusCode` is not set.

***

### statusCode?

> `optional` **statusCode?**: `number`

Defined in: [types/RespondOptions.ts:27](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/RespondOptions.ts#L27)

Status code.
