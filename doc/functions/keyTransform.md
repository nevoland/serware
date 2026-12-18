[**serware**](../README.md)

***

[serware](../README.md) / keyTransform

# Function: keyTransform()

> **keyTransform**\<`Key`, `StoreKey`\>(`transform`): \<`Value`\>(`store`) => [`Store`](../type-aliases/Store.md)\<`Key`, `Value`\>

Defined in: [tools/keyTransform.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/keyTransform.ts#L9)

Returns a function that wraps a store into a store that transforms the keys with `transform`, such as to store the responses that `cache` stores by URL instead of by request.

## Type Parameters

### Key

`Key`

### StoreKey

`StoreKey`

## Parameters

### transform

(`key`) => `StoreKey`

Returns the key to use in the wrapped store.

## Returns

A function that wraps a store.

\<`Value`\>(`store`) => [`Store`](../type-aliases/Store.md)\<`Key`, `Value`\>
