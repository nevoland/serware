[**serware**](../README.md)

***

[serware](../README.md) / middlewareListFromRouteFile

# Function: middlewareListFromRouteFile()

> **middlewareListFromRouteFile**(`file`): readonly [`RouteFile`](../type-aliases/RouteFile.md)[]

Defined in: tools/middlewareListFromRouteFile.ts:10

Returns the `_middleware` files that apply to the `file`: those of its folder and of the folders that hold it, from the root folder down.

## Parameters

### file

[`RouteFile`](../type-aliases/RouteFile.md)

The file of a route tree.

## Returns

readonly [`RouteFile`](../type-aliases/RouteFile.md)[]

The `_middleware` files, root first.
