[**serware**](../README.md)

***

[serware](../README.md) / matchUrl

# Function: matchUrl()

> **matchUrl**(`pattern`, `groupNames`, `handler`): [`Handler`](../type-aliases/Handler.md)

Defined in: [tools/matchUrl.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/matchUrl.ts#L14)

Calls the `handler` if the `pattern` matches the start of the URL path, with the values of its groups set in `request.matches` under the `groupNames`, and with `request.pathname` set to the rest of the URL path. Otherwise, passes the request on to the next handler.
The part of the URL path to match is `request.pathname`, which is set from the request URL if it is not set yet.

## Parameters

### pattern

`RegExp`

The regular expression to match.

### groupNames

readonly `string`[]

The names of the groups of the `pattern`, in order.

### handler

[`Handler`](../type-aliases/Handler.md)

The handler of the matching requests.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
