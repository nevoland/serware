[**serware**](../README.md)

***

[serware](../README.md) / AskOptions

# Type Alias: AskOptions

> **AskOptions** = [`MockRequestOptions`](MockRequestOptions.md) & `object`

Defined in: [types/AskOptions.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/AskOptions.ts#L7)

Options of `ask`: the options of the mock request, with the socket it comes from.

## Type Declaration

### socket?

> `optional` **socket?**: [`MockSocket`](../classes/MockSocket.md)

Socket the request comes from, to which the response is written. Defaults to a new `MockSocket`.
