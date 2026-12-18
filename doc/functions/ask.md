[**serware**](../README.md)

***

[serware](../README.md) / ask

# Function: ask()

> **ask**(`handler`, `options?`): `Promise`\<[`MockResponse`](../classes/MockResponse.md)\>

Defined in: [tools/ask.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/ask.ts#L16)

Sends a mock request made from the `options` to the `handler`, and resolves with its response once it is handled. Useful to test handlers.

## Parameters

### handler

[`Handler`](../type-aliases/Handler.md)

The handler of the request.

### options?

[`AskOptions`](../type-aliases/AskOptions.md) = `{}`

The options of the mock request.

## Returns

`Promise`\<[`MockResponse`](../classes/MockResponse.md)\>

A promise that resolves with the mock response, which `toString` method resolves with what was written to the socket.
