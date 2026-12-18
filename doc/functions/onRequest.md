[**serware**](../README.md)

***

[serware](../README.md) / onRequest

# Function: onRequest()

> **onRequest**(`handle`): (`incomingMessage`, `response`) => `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [adapters/onRequest.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/onRequest.ts#L13)

Adapts the `handle` handler to a listener of the `request` event of a Node HTTP server.
The response ends once the handler resolves, unless its `Connection` header is `keep-alive`.

## Parameters

### handle

[`Handler`](../type-aliases/Handler.md)

The handler of the requests.

## Returns

A listener of the `request` event.

(`incomingMessage`, `response`) => `Promise`\<[`Response`](../interfaces/Response.md)\>
