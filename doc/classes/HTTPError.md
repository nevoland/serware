[**serware**](../README.md)

***

[serware](../README.md) / HTTPError

# Class: HTTPError

Defined in: [errors/HTTPError.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/errors/HTTPError.ts#L8)

Error with an HTTP status code, which `handleError` responds with.

## Extends

- `Error`

## Constructors

### Constructor

> **new HTTPError**(`statusCode`, `message?`, `headers?`): `HTTPError`

Defined in: [errors/HTTPError.ts:22](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/errors/HTTPError.ts#L22)

#### Parameters

##### statusCode

`number`

The status code of the response to the error.

##### message?

`string` \| `undefined`

The message of the error, which `handleError` uses as the body of the response. Defaults to the standard message of the status code.

##### headers?

[`HeaderMap`](../type-aliases/HeaderMap.md)

The headers of the response to the error, which `handleError` sets.

#### Returns

`HTTPError`

#### Overrides

`Error.constructor`

## Properties

### headers?

> `optional` **headers?**: [`HeaderMap`](../type-aliases/HeaderMap.md)

Defined in: [errors/HTTPError.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/errors/HTTPError.ts#L12)

Headers of the response to the error, such as `Allow` for a `405` status code or `WWW-Authenticate` for a `401` one.

***

### statusCode

> **statusCode**: `number`

Defined in: [errors/HTTPError.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/errors/HTTPError.ts#L16)

Status code of the response to the error.
