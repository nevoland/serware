[**serware**](../README.md)

***

[serware](../README.md) / MockRequestOptions

# Type Alias: MockRequestOptions

> **MockRequestOptions** = `object`

Defined in: [types/MockRequestOptions.ts:6](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L6)

Options of a `MockRequest`.

## Properties

### body?

> `optional` **body?**: `string` \| `Buffer` \| `null`

Defined in: [types/MockRequestOptions.ts:10](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L10)

Body of the request. Defaults to `null`, for no body.

***

### cookies?

> `optional` **cookies?**: `Record`\<`string`, `string` \| `undefined`\>

Defined in: [types/MockRequestOptions.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L14)

Cookie values, by cookie name. They are read instead of the `Cookie` header.

***

### headers?

> `optional` **headers?**: `IncomingHttpHeaders`

Defined in: [types/MockRequestOptions.ts:18](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L18)

Headers of the request, by header name in lower case. Defaults to no headers.

***

### method?

> `optional` **method?**: `string`

Defined in: [types/MockRequestOptions.ts:22](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L22)

Method of the request. Defaults to `"GET"`.

***

### url?

> `optional` **url?**: `string`

Defined in: [types/MockRequestOptions.ts:26](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/MockRequestOptions.ts#L26)

URL of the request. Defaults to `"/"`.
