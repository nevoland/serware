[**serware**](../README.md)

***

[serware](../README.md) / cache

# Function: cache()

> **cache**(`options`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/cache.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/cache.ts#L17)

Responds with the response stored in the `store` for the request, if any. Otherwise, gets the response from the next handler and stores its status code, its headers, and a copy of its body once it is written.

## Parameters

### options

[`CacheOptions`](../type-aliases/CacheOptions.md)

The options.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
