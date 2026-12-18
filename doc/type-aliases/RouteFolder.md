[**serware**](../README.md)

***

[serware](../README.md) / RouteFolder

# Type Alias: RouteFolder

> **RouteFolder** = [`RouteNode`](RouteNode.md) & `object`

Defined in: types/RouteFolder.ts:7

Folder of a route tree made by `createRouteTree`.

## Type Declaration

### childrenList

> **childrenList**: readonly ([`RouteFile`](RouteFile.md) \| `RouteFolder`)[]

Subfolders and files that match segments of URL paths, sorted by precedence.

### handlerMap

> **handlerMap**: `Readonly`\<`Record`\<`string`, [`RouteFile`](RouteFile.md)\>\>

Files that apply to the folder and its subfolders, by name without extension: `_middleware`, `_error` and `_404`.
