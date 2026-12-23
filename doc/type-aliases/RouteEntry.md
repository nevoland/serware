[**serware**](../README.md)

***

[serware](../README.md) / RouteEntry

# Type Alias: RouteEntry

> **RouteEntry** = `object`

Defined in: types/RouteEntry.ts:4

Module of a route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions, such as `{ path: "routes/api/GET.ts", module: () => import("./routes/api/GET.ts") }`.

## Properties

### module

> **module**: () => `Promise`\<`unknown`\>

Defined in: types/RouteEntry.ts:8

Imports the module.

#### Returns

`Promise`\<`unknown`\>

***

### path

> **path**: `string`

Defined in: types/RouteEntry.ts:12

Path of the module file, with its extension, such as `routes/api/GET.ts`.
