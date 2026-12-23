[**serware**](../README.md)

***

[serware](../README.md) / getSessionValue

# Function: getSessionValue()

> **getSessionValue**(`request`, `name`, `defaultValue?`): `unknown`

Defined in: [tools/getSessionValue.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/getSessionValue.ts#L11)

Returns the value of the session of the `request` under `name`, or `defaultValue` if there is none.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

### name

`string`

The name of the value.

### defaultValue?

`unknown`

The value to return if the session has no value under `name`.

## Returns

`unknown`

The value.
