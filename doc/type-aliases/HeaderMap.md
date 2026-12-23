[**serware**](../README.md)

***

[serware](../README.md) / HeaderMap

# Type Alias: HeaderMap

> **HeaderMap** = \{\[`name`: `string`\]: [`HeaderValue`](HeaderValue.md); \} \| \{ `entries`: `Iterable`\<readonly \[`string`, [`HeaderValue`](HeaderValue.md)\]\>; \}

Defined in: [types/HeaderMap.ts:6](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/HeaderMap.ts#L6)

Header values by header name, as a plain object or as an object with an `entries` method, such as a `Headers` or a `Map` instance.
