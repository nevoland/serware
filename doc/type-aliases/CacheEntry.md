[**serware**](../README.md)

***

[serware](../README.md) / CacheEntry

# Type Alias: CacheEntry

> **CacheEntry** = `Omit`\<[`RespondOptions`](RespondOptions.md), `"body"`\> & `object`

Defined in: [types/CacheEntry.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/CacheEntry.ts#L7)

Response stored by the `cache` handler.

## Type Declaration

### body?

> `optional` **body?**: [`Body`](Body.md) \| `Promise`\<`Buffer`\>

Body of the response, or a promise that resolves with it while the response is written.

### compress?

> `optional` **compress?**: `boolean`

Set to `false` by the `cache` handler.
