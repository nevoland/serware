[**serware**](../README.md)

***

[serware](../README.md) / ReloadOptions

# Type Alias: ReloadOptions

> **ReloadOptions** = `object`

Defined in: [types/ReloadOptions.ts:4](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ReloadOptions.ts#L4)

Options of `reload`.

## Properties

### delay?

> `optional` **delay?**: `number`

Defined in: [types/ReloadOptions.ts:8](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ReloadOptions.ts#L8)

Delay, in milliseconds, without file change after which the module is restarted. Defaults to `1000`.

***

### modulePath

> **modulePath**: `string`

Defined in: [types/ReloadOptions.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ReloadOptions.ts#L12)

Path of the module to run in a worker thread. Its default export is called to start it, and can return a function, or a promise that resolves with a function, that stops it.

***

### onReload?

> `optional` **onReload?**: (`path`) => `void`

Defined in: [types/ReloadOptions.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ReloadOptions.ts#L16)

Called with the `path` of the changed file before the module is restarted.

#### Parameters

##### path

`string`

#### Returns

`void`

***

### watcher

> **watcher**: `object`

Defined in: [types/ReloadOptions.ts:20](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/ReloadOptions.ts#L20)

File watcher, such as the one `chokidar.watch()` returns. Its `ready` event starts the module, and its `change` events restart it.

#### on()

> **on**(`eventName`, `listener`): `unknown`

##### Parameters

###### eventName

`"change"` \| `"ready"`

###### listener

(`path`) => `void`

##### Returns

`unknown`
