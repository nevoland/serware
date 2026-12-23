[**serware**](../README.md)

***

[serware](../README.md) / reload

# Function: reload()

> **reload**(`options`): `void`

Defined in: [tools/reload.ts:19](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/reload.ts#L19)

Starts the module at `modulePath` in a worker thread once the `watcher` is ready, and restarts it when the `watcher` reports a file change, once no other change happened during `delay`.

## Parameters

### options

[`ReloadOptions`](../type-aliases/ReloadOptions.md)

The options.

## Returns

`void`
