[**serware**](../README.md)

***

[serware](../README.md) / setSessionValue

# Function: setSessionValue()

> **setSessionValue**\<`Value`\>(`request`, `name`, `value`): `Value` \| `undefined`

Defined in: [tools/setSessionValue.ts:14](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/setSessionValue.ts#L14)

Sets the value of the session of the `request` under `name`, and creates the session if there is none. Setting it to `undefined` removes it.
The session is replaced rather than changed, so that the `session` handler stores it.

## Type Parameters

### Value

`Value`

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### name

`string`

The name of the value.

### value

`Value`

The value to set.

## Returns

`Value` \| `undefined`

The `value`.
