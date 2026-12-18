[**serware**](../README.md)

***

[serware](../README.md) / HandleErrorOptions

# Type Alias: HandleErrorOptions

> **HandleErrorOptions** = `object`

Defined in: [types/HandleErrorOptions.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/HandleErrorOptions.ts#L7)

Options of the `handleError` handler.

## Properties

### callback?

> `optional` **callback?**: (`error`, `request`, `response`) => `unknown`

Defined in: [types/HandleErrorOptions.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/HandleErrorOptions.ts#L12)

Called with the thrown `error`, the `request`, and the `response` to the error, before it is written. It can change the response.
It is also called if the headers of the response are already sent, before the response is destroyed.

#### Parameters

##### error

`unknown`

##### request

[`Request`](../interfaces/Request.md)

##### response

[`Response`](../interfaces/Response.md)

#### Returns

`unknown`
