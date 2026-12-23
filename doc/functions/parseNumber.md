[**serware**](../README.md)

***

[serware](../README.md) / parseNumber

# Function: parseNumber()

> **parseNumber**(`value`): `number` \| `null`

Defined in: [tools/parseNumber.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/parseNumber.ts#L7)

Returns the integer that the `value` starts with, in base 10.

## Parameters

### value

`unknown`

The value to parse, such as a header value.

## Returns

`number` \| `null`

The integer, or `null` if the `value` does not start with one.
