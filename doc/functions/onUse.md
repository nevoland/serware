[**serware**](../README.md)

***

[serware](../README.md) / onUse

# Function: onUse()

> **onUse**(`handle`): (`incomingMessage`, `response`, `next`) => `Promise`\<`void`\>

Defined in: [adapters/onUse.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/onUse.ts#L15)

Adapts the `handle` handler to the [`connect`](https://github.com/senchalabs/connect) middleware API, also used by Express.
When `handle` calls `next`, the next middleware handles the request, and `next` resolves with the response once that middleware finished it. The Serware handlers can then inspect the response, but not change it, as it is already sent.
Errors thrown by `handle` are passed to the next error middleware.

## Parameters

### handle

[`Handler`](../type-aliases/Handler.md)

The handler of the requests.

## Returns

A `connect` middleware.

(`incomingMessage`, `response`, `next`) => `Promise`\<`void`\>
