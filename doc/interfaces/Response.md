[**serware**](../README.md)

***

[serware](../README.md) / Response

# Interface: Response

Defined in: [types/Response.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L9)

Response returned by the handlers: the server response of the Node HTTP server, with the properties that the handlers read to write it.

## Extends

- `ServerResponse`

## Properties

### body?

> `optional` **body?**: [`Body`](../type-aliases/Body.md)

Defined in: [types/Response.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L13)

Body to write. Written by `writeBody` or `writeCompressibleBody`.

***

### charset?

> `optional` **charset?**: `BufferEncoding` \| `null`

Defined in: [types/Response.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L17)

Character encoding of the body, if it is a string. `null` stands for the default one, UTF-8.

***

### compress?

> `optional` **compress?**: `boolean`

Defined in: [types/Response.ts:21](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L21)

If `true`, `writeContentEncoding` sets the `Content-Encoding` header to an encoding that the client accepts, and `writeCompressibleBody` compresses the body with it.

***

### cookies?

> `optional` **cookies?**: `string`[]

Defined in: [types/Response.ts:25](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L25)

Values of the `Set-Cookie` header. Added by `setCookie` and written by `writeCookies`.

***

### refreshSession?

> `optional` **refreshSession?**: `boolean`

Defined in: [types/Response.ts:29](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L29)

If `true`, the `session` handler stores the session under a new key.

***

### tube?

> `optional` **tube?**: `Duplex`

Defined in: [types/Response.ts:33](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Response.ts#L33)

Stream through which the body is written. Set by `cache` to get a copy of the body.
