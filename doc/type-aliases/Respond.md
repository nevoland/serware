[**serware**](../README.md)

***

[serware](../README.md) / Respond

# Type Alias: Respond

> **Respond** = (`options?`) => [`Response`](../interfaces/Response.md)

Defined in: [types/Respond.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Respond.ts#L9)

Returns the response of the request, after applying the `options`, if any.
Provided with a request instead, it returns the response of that request: this lets it be the `next` handler that ends a chain of handlers.

## Parameters

### options?

[`RespondOptions`](RespondOptions.md) \| [`Request`](../interfaces/Request.md) \| `null`

## Returns

[`Response`](../interfaces/Response.md)
