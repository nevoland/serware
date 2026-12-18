[**serware**](../README.md)

***

[serware](../README.md) / Store

# Type Alias: Store\<Key, Value\>

> **Store**\<`Key`, `Value`\> = `object`

Defined in: [types/Store.ts:4](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Store.ts#L4)

Store of values by key, such as a `Map` or the store that `sessionStoreMap` returns. Its methods can return promises.

## Type Parameters

### Key

`Key`

### Value

`Value`

## Methods

### delete()

> **delete**(`key`): `unknown`

Defined in: [types/Store.ts:5](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Store.ts#L5)

#### Parameters

##### key

`Key`

#### Returns

`unknown`

***

### get()

> **get**(`key`): `Value` \| `Promise`\<`Value` \| `undefined`\> \| `undefined`

Defined in: [types/Store.ts:6](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Store.ts#L6)

#### Parameters

##### key

`Key`

#### Returns

`Value` \| `Promise`\<`Value` \| `undefined`\> \| `undefined`

***

### has()

> **has**(`key`): `boolean` \| `Promise`\<`boolean`\>

Defined in: [types/Store.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Store.ts#L7)

#### Parameters

##### key

`Key`

#### Returns

`boolean` \| `Promise`\<`boolean`\>

***

### set()

> **set**(`key`, `value`): `unknown`

Defined in: [types/Store.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Store.ts#L8)

#### Parameters

##### key

`Key`

##### value

`Value`

#### Returns

`unknown`
