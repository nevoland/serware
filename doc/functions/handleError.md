[**serware**](../README.md)

***

[serware](../README.md) / handleError

# Function: handleError()

> **handleError**(`options?`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/handleError.ts:25](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/handleError.ts#L25)

Responds to the errors that the next handlers throw. The response of the request is cleared of what the next handlers set on it, then its status code is set to the `status` or the `statusCode` property of the error, or to `500` if there is none, its headers to the `headers` property of the error, if any, and its body to the error message.
If the headers of the response are already sent, it is too late to respond to the error: the response is destroyed instead, which closes the connection.

## Parameters

### options?

[`HandleErrorOptions`](../type-aliases/HandleErrorOptions.md) = `{}`

The options.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
