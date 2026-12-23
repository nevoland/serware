[**serware**](../README.md)

***

[serware](../README.md) / MockSocket

# Class: MockSocket

Defined in: [adapters/MockSocket.ts:6](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L6)

Socket that keeps the chunks written to it, to test handlers without a network connection.

## Extends

- `Duplex`

## Constructors

### Constructor

> **new MockSocket**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:22](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L22)

#### Returns

`MockSocket`

#### Overrides

`Duplex.constructor`

## Properties

### bufferSize

> **bufferSize**: `number`

Defined in: [adapters/MockSocket.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L7)

***

### bytesRead

> **bytesRead**: `number`

Defined in: [adapters/MockSocket.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L8)

***

### bytesWritten

> **bytesWritten**: `number`

Defined in: [adapters/MockSocket.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L9)

***

### chunks

> **chunks**: `Buffer`\<`ArrayBufferLike`\>[]

Defined in: [adapters/MockSocket.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L13)

Chunks written to the socket.

***

### connecting

> **connecting**: `boolean`

Defined in: [adapters/MockSocket.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L14)

***

### localAddress

> **localAddress**: `string`

Defined in: [adapters/MockSocket.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L15)

***

### localPort

> **localPort**: `number`

Defined in: [adapters/MockSocket.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L16)

***

### pending

> **pending**: `boolean`

Defined in: [adapters/MockSocket.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L17)

***

### remoteAddress

> **remoteAddress**: `string`

Defined in: [adapters/MockSocket.ts:18](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L18)

***

### remoteFamily

> **remoteFamily**: `string`

Defined in: [adapters/MockSocket.ts:19](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L19)

***

### remotePort

> **remotePort**: `number`

Defined in: [adapters/MockSocket.ts:20](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L20)

## Methods

### \_write()

> **\_write**(`chunk`, `_encoding`, `callback`): `void`

Defined in: [adapters/MockSocket.ts:37](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L37)

#### Parameters

##### chunk

`Buffer`

##### \_encoding

`BufferEncoding`

##### callback

(`error?`) => `void`

#### Returns

`void`

#### Overrides

`Duplex._write`

***

### address()

> **address**(): `object`

Defined in: [adapters/MockSocket.ts:46](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L46)

#### Returns

`object`

##### address

> **address**: `string` = `"127.0.0.1"`

##### family

> **family**: `string` = `"IPv4"`

##### port

> **port**: `number` = `80`

***

### connect()

> **connect**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:54](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L54)

#### Returns

`MockSocket`

***

### ref()

> **ref**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:58](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L58)

#### Returns

`MockSocket`

***

### setKeepAlive()

> **setKeepAlive**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:62](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L62)

#### Returns

`MockSocket`

***

### setNoDelay()

> **setNoDelay**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:66](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L66)

#### Returns

`MockSocket`

***

### setTimeout()

> **setTimeout**(`_delay`, `_callback?`): `MockSocket`

Defined in: [adapters/MockSocket.ts:70](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L70)

#### Parameters

##### \_delay

`number`

##### \_callback?

() => `void`

#### Returns

`MockSocket`

***

### unref()

> **unref**(): `MockSocket`

Defined in: [adapters/MockSocket.ts:74](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/adapters/MockSocket.ts#L74)

#### Returns

`MockSocket`
