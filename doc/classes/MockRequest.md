[**serware**](../README.md)

***

[serware](../README.md) / MockRequest

# Class: MockRequest

Defined in: [adapters/MockRequest.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L10)

Readable stream that stands in for the incoming message of a Node HTTP server, to test handlers without a network connection.

## Extends

- `Readable`

## Constructors

### Constructor

> **new MockRequest**(`__namedParameters?`, `socket?`): `MockRequest`

Defined in: [adapters/MockRequest.ts:27](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L27)

#### Parameters

##### \_\_namedParameters?

[`MockRequestOptions`](../type-aliases/MockRequestOptions.md) = `{}`

##### socket?

[`MockSocket`](MockSocket.md) \| `null`

#### Returns

`MockRequest`

#### Overrides

`Readable.constructor`

## Properties

### aborted

> **aborted**: `boolean`

Defined in: [adapters/MockRequest.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L11)

***

### body

> **body**: `string` \| `Buffer`\<`ArrayBufferLike`\> \| `null`

Defined in: [adapters/MockRequest.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L12)

***

### complete

> **complete**: `boolean`

Defined in: [adapters/MockRequest.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L13)

***

### connection

> **connection**: [`MockSocket`](MockSocket.md) \| `null`

Defined in: [adapters/MockRequest.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L14)

***

### cookies

> **cookies**: `Record`\<`string`, `string` \| `undefined`\> \| `undefined`

Defined in: [adapters/MockRequest.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L15)

***

### headers

> **headers**: `IncomingHttpHeaders`

Defined in: [adapters/MockRequest.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L16)

***

### httpVersion

> **httpVersion**: `string`

Defined in: [adapters/MockRequest.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L17)

***

### httpVersionMajor

> **httpVersionMajor**: `number`

Defined in: [adapters/MockRequest.ts:18](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L18)

***

### httpVersionMinor

> **httpVersionMinor**: `number`

Defined in: [adapters/MockRequest.ts:19](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L19)

***

### method

> **method**: `string`

Defined in: [adapters/MockRequest.ts:20](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L20)

***

### rawHeaders

> **rawHeaders**: `string`[]

Defined in: [adapters/MockRequest.ts:21](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L21)

***

### rawTrailers

> **rawTrailers**: `string`[]

Defined in: [adapters/MockRequest.ts:22](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L22)

***

### socket

> **socket**: [`MockSocket`](MockSocket.md) \| `null`

Defined in: [adapters/MockRequest.ts:23](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L23)

***

### trailers

> **trailers**: `Dict`\<`string`\>

Defined in: [adapters/MockRequest.ts:24](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L24)

***

### url

> **url**: `string`

Defined in: [adapters/MockRequest.ts:25](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L25)

## Methods

### \_read()

> **\_read**(): `void`

Defined in: [adapters/MockRequest.ts:56](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L56)

#### Returns

`void`

#### Overrides

`Readable._read`

***

### destroy()

> **destroy**(): `MockRequest`

Defined in: [adapters/MockRequest.ts:63](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L63)

Destroy the stream. Optionally emit an `'error'` event, and emit a `'close'` event (unless `emitClose` is set to `false`). After this call, the readable
stream will release any internal resources and subsequent calls to `push()` will be ignored.

Once `destroy()` has been called any further calls will be a no-op and no
further errors except from `_destroy()` may be emitted as `'error'`.

Implementors should not override this method, but instead implement `readable._destroy()`.

#### Returns

`MockRequest`

#### Since

v8.0.0

#### Overrides

`Readable.destroy`

***

### setTimeout()

> **setTimeout**(`delay`, `callback?`): `MockRequest`

Defined in: [adapters/MockRequest.ts:67](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockRequest.ts#L67)

#### Parameters

##### delay

`number`

##### callback?

() => `void`

#### Returns

`MockRequest`
