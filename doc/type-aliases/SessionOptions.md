[**serware**](../README.md)

***

[serware](../README.md) / SessionOptions

# Type Alias: SessionOptions

> **SessionOptions** = `object`

Defined in: [types/SessionOptions.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L9)

Options of the `session` handler.

## Properties

### domain?

> `optional` **domain?**: `string`

Defined in: [types/SessionOptions.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L13)

`Domain` attribute of the session cookie.

***

### generateKey?

> `optional` **generateKey?**: () => `string` \| `Promise`\<`string`\>

Defined in: [types/SessionOptions.ts:17](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L17)

Returns a new session key. Defaults to 48 random bytes in hexadecimal.

#### Returns

`string` \| `Promise`\<`string`\>

***

### maxAge?

> `optional` **maxAge?**: `number`

Defined in: [types/SessionOptions.ts:21](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L21)

Duration of the session cookie, in milliseconds. Defaults to seven days.

***

### name?

> `optional` **name?**: `string`

Defined in: [types/SessionOptions.ts:25](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L25)

Name of the session cookie, which holds the session key. Defaults to `"session"`.

***

### path?

> `optional` **path?**: `string`

Defined in: [types/SessionOptions.ts:29](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L29)

`Path` attribute of the session cookie. Defaults to `"/"`.

***

### sameSite?

> `optional` **sameSite?**: `SerializeOptions`\[`"sameSite"`\]

Defined in: [types/SessionOptions.ts:33](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L33)

`SameSite` attribute of the session cookie. Defaults to `"lax"`.

***

### secure?

> `optional` **secure?**: `boolean`

Defined in: [types/SessionOptions.ts:37](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L37)

If `true`, sets the `Secure` attribute of the session cookie.

***

### store

> **store**: `Pick`\<[`Store`](Store.md)\<`string`, [`Session`](Session.md)\>, `"delete"` \| `"get"` \| `"set"`\>

Defined in: [types/SessionOptions.ts:41](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/SessionOptions.ts#L41)

Store of the sessions, by session key.
