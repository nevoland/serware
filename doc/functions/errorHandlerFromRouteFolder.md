[**serware**](../README.md)

***

[serware](../README.md) / errorHandlerFromRouteFolder

# Function: errorHandlerFromRouteFolder()

> **errorHandlerFromRouteFolder**(`folder`): [`RouteFile`](../type-aliases/RouteFile.md) \| `undefined`

Defined in: tools/errorHandlerFromRouteFolder.ts:10

Returns the nearest `_error` file of the `folder` and of the folders that hold it, from the `folder` up. The next one up is that of the parent of the folder of the returned file.

## Parameters

### folder

[`RouteFolder`](../type-aliases/RouteFolder.md)

The folder of a route tree.

## Returns

[`RouteFile`](../type-aliases/RouteFile.md) \| `undefined`

The nearest `_error` file, if any.
