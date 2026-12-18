[**serware**](../README.md)

***

[serware](../README.md) / getCookies

# Function: getCookies()

> **getCookies**(`request`): `Record`\<`string`, `string` \| `undefined`\>

Defined in: [tools/getCookies.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/getCookies.ts#L11)

Returns the cookie values of the `request`, by cookie name. They are parsed from its `Cookie` header and set in `request.cookies` on the first call.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

## Returns

`Record`\<`string`, `string` \| `undefined`\>

The cookie values.
