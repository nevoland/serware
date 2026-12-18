[**serware**](../README.md)

***

[serware](../README.md) / MockResponse

# Class: MockResponse

Defined in: [adapters/MockResponse.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockResponse.ts#L9)

Server response that reads what was written to its `MockSocket`, to test handlers without a network connection.

## Extends

- `ServerResponse`

## Constructors

### Constructor

> **new MockResponse**(`request`): `MockResponse`

Defined in: [adapters/MockResponse.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockResponse.ts#L10)

#### Parameters

##### request

`IncomingMessage`

#### Returns

`MockResponse`

#### Overrides

`ServerResponse.constructor`

## Methods

### toBinary()

> **toBinary**(): `Promise`\<`string`\>

Defined in: [adapters/MockResponse.ts:37](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockResponse.ts#L37)

Resolves with the written response, once it is finished.

#### Returns

`Promise`\<`string`\>

A promise that resolves with the written response, with its headers as text and its body in Base64.

***

### toString()

> **toString**(): `Promise`\<`string`\>

Defined in: [adapters/MockResponse.ts:20](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockResponse.ts#L20)

Resolves with the written response, once it is finished.

#### Returns

`Promise`\<`string`\>

A promise that resolves with the written response, as text.
