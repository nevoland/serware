[**serware**](../README.md)

***

[serware](../README.md) / onUpgrade

# Function: onUpgrade()

> **onUpgrade**(`next`): (`this`, `incomingMessage`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: [adapters/onUpgrade.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/onUpgrade.ts#L16)

Adapts the `next` handler to a listener of the `upgrade` event of a Node HTTP server.
The `request.connect` function opens the WebSocket connection, and `request.respond` creates a response on the socket of the request, to reject the upgrade.

## Parameters

### next

[`Handler`](../type-aliases/Handler.md)

The handler of the upgrade requests.

## Returns

A listener of the `upgrade` event.

(`this`, `incomingMessage`, `socket`, `head`) => `Promise`\<`void`\>
