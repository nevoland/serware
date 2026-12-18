[**serware**](../README.md)

***

[serware](../README.md) / CacheOptions

# Type Alias: CacheOptions

> **CacheOptions** = `object`

Defined in: [types/CacheOptions.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/CacheOptions.ts#L8)

Options of the `cache` handler.

## Properties

### shouldCache?

> `optional` **shouldCache?**: (`request`) => `boolean`

Defined in: [types/CacheOptions.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/CacheOptions.ts#L12)

Returns `false` to skip the cache for the `request`. Defaults to always returning `true`.

#### Parameters

##### request

[`Request`](../interfaces/Request.md)

#### Returns

`boolean`

***

### store

> **store**: `Pick`\<[`Store`](Store.md)\<[`Request`](../interfaces/Request.md), [`CacheEntry`](CacheEntry.md)\>, `"get"` \| `"has"` \| `"set"`\>

Defined in: [types/CacheOptions.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/CacheOptions.ts#L16)

Store of the cached responses, by request. Use `keyTransform` to store them by another key, such as the URL.
