[**serware**](../README.md)

***

[serware](../README.md) / getAcceptedEncodingList

# Function: getAcceptedEncodingList()

> **getAcceptedEncodingList**(`acceptEncoding?`): `string`[]

Defined in: [tools/getAcceptedEncodingList.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/getAcceptedEncodingList.ts#L11)

Returns the supported compression encodings that the `acceptEncoding` header value lists, in order.

## Parameters

### acceptEncoding?

`string`

The value of the `Accept-Encoding` header.

## Returns

`string`[]

The accepted encodings.
