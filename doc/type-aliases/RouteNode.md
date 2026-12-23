[**serware**](../README.md)

***

[serware](../README.md) / RouteNode

# Type Alias: RouteNode

> **RouteNode** = `object`

Defined in: types/RouteNode.ts:6

Folder or file of a route tree made by `createRouteTree`.

## Properties

### match

> **match**: `RegExp`

Defined in: types/RouteNode.ts:10

Tests a decoded segment of a URL path, with a named group per parameter, such as `/^about$/su` or `/^(?<slug>.+)_preview\.html$/su`.

***

### parent

> **parent**: [`RouteFolder`](RouteFolder.md) \| `undefined`

Defined in: types/RouteNode.ts:14

Folder that holds the node. The root folder has none.

***

### path

> **path**: `string`

Defined in: types/RouteNode.ts:18

Path of the node from the root folder, without groups, such as `api/users` or `api/users/GET.ts`. The path of the root folder is empty.
