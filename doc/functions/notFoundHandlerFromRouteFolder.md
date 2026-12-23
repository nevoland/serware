[**serware**](../README.md)

***

[serware](../README.md) / notFoundHandlerFromRouteFolder

# Function: notFoundHandlerFromRouteFolder()

> **notFoundHandlerFromRouteFolder**(`folder`): [`RouteFile`](../type-aliases/RouteFile.md) \| `undefined`

Defined in: tools/notFoundHandlerFromRouteFolder.ts:10

Returns the nearest `_404` file of the `folder` and of the folders that hold it, from the `folder` up.

## Parameters

### folder

[`RouteFolder`](../type-aliases/RouteFolder.md)

The folder of a route tree.

## Returns

[`RouteFile`](../type-aliases/RouteFile.md) \| `undefined`

The nearest `_404` file, if any.
