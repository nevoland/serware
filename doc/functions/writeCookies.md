[**serware**](../README.md)

***

[serware](../README.md) / writeCookies

# Function: writeCookies()

> **writeCookies**(`request`, `next`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/writeCookies.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/writeCookies.ts#L10)

Sets the `Set-Cookie` header of the response that the next handlers return to the cookies that `setCookie` added to it, if any.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### next

[`NextHandler`](../type-aliases/NextHandler.md)

The next handler.

## Returns

`Promise`\<[`Response`](../interfaces/Response.md)\>

The response.
