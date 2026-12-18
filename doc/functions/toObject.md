[**serware**](../README.md)

***

[serware](../README.md) / toObject

# Function: toObject()

> **toObject**(`headers`): `Readonly`\<`Record`\<`string`, [`HeaderValue`](../type-aliases/HeaderValue.md)\>\>

Defined in: [tools/toObject.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/toObject.ts#L9)

Returns the `headers` as a plain object. If they are not one already, such as a `Headers` or a `Map` instance, the headers with a `null` or `undefined` value are left out.

## Parameters

### headers

[`HeaderMap`](../type-aliases/HeaderMap.md)

The headers.

## Returns

`Readonly`\<`Record`\<`string`, [`HeaderValue`](../type-aliases/HeaderValue.md)\>\>

The header values, by header name.
