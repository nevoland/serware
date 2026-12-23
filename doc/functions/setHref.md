[**serware**](../README.md)

***

[serware](../README.md) / setHref

# Function: setHref()

> **setHref**(`request`, `secure?`, `host?`): `URL`

Defined in: [tools/setHref.ts:13](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/setHref.ts#L13)

Sets the parsed URL of the `request` in `request.href`, and its path in `request.pathname`, unless `request.href` is already set.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### secure?

`boolean` = `false`

If `true`, the protocol of the URL is `https`. Defaults to `false`.

### host?

`string` = `"localhost"`

The host of the URL if the request has no `Host` header. Defaults to `localhost`.

## Returns

`URL`

The parsed URL.
