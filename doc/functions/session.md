[**serware**](../README.md)

***

[serware](../README.md) / session

# Function: session()

> **session**(`options`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/session.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/session.ts#L14)

Loads the session that the key of the session cookie designates into `request.session`, or sets it to `null` if there is none.
Once the next handlers have responded, it stores the session if it changed, under a new key if there is none or if `response.refreshSession` is `true`. Setting `request.session` to `null` deletes the session.

## Parameters

### options

[`SessionOptions`](../type-aliases/SessionOptions.md)

The options.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
