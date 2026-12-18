[**serware**](../README.md)

***

[serware](../README.md) / middlewareListFromRouteFolder

# Function: middlewareListFromRouteFolder()

> **middlewareListFromRouteFolder**(`folder`): readonly [`RouteFile`](../type-aliases/RouteFile.md)[]

Defined in: tools/middlewareListFromRouteFolder.ts:10

Returns the `_middleware` files of the `folder` and of the folders that hold it, from the root folder down.

## Parameters

### folder

[`RouteFolder`](../type-aliases/RouteFolder.md)

The folder of a route tree.

## Returns

readonly [`RouteFile`](../type-aliases/RouteFile.md)[]

The `_middleware` files, root first.
