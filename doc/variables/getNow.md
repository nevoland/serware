[**serware**](../README.md)

***

[serware](../README.md) / getNow

# Variable: getNow

> `const` **getNow**: () => `number`

Defined in: [tools/getNow.ts:4](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/getNow.ts#L4)

Returns the current time, in milliseconds since the Unix epoch. If the `NODE_ENV` environment variable is `test`, it always returns the same time, so that the outputs that depend on it do not change from one test run to another.

## Returns

`number`
