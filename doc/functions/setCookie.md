[**serware**](../README.md)

***

[serware](../README.md) / setCookie

# Function: setCookie()

> **setCookie**(`response`, `name`, `value`, `options?`): `string`

Defined in: [tools/setCookie.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/setCookie.ts#L14)

Adds a cookie to the `Set-Cookie` header values of the `response`, which `writeCookies` writes.

## Parameters

### response

[`Response`](../interfaces/Response.md)

The response.

### name

`string`

The name of the cookie.

### value

`string`

The value of the cookie.

### options?

`SerializeOptions`

The attributes of the cookie, and the options of its serialization.

## Returns

`string`

The `Set-Cookie` header value of the cookie.
