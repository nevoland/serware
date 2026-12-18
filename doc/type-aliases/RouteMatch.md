[**serware**](../README.md)

***

[serware](../README.md) / RouteMatch

# Type Alias: RouteMatch

> **RouteMatch** = \{ `file`: [`RouteFile`](RouteFile.md); `paramMap`: [`RouteParamMap`](RouteParamMap.md); `status`: `200`; \} \| \{ `folderList`: readonly [`RouteFolder`](RouteFolder.md)[]; `paramMap`: [`RouteParamMap`](RouteParamMap.md); `status`: `400` \| `404` \| `405`; \}

Defined in: types/RouteMatch.ts:8

Result of `matchRoute`: the file that answers a URL path, or the folders that explain why none does.

## Union Members

### Type Literal

\{ `file`: [`RouteFile`](RouteFile.md); `paramMap`: [`RouteParamMap`](RouteParamMap.md); `status`: `200`; \}

#### file

> **file**: [`RouteFile`](RouteFile.md)

File that answers the URL path.

#### paramMap

> **paramMap**: [`RouteParamMap`](RouteParamMap.md)

Values of the parameters of the path of the file.

#### status

> **status**: `200`

A file answers the URL path.

***

### Type Literal

\{ `folderList`: readonly [`RouteFolder`](RouteFolder.md)[]; `paramMap`: [`RouteParamMap`](RouteParamMap.md); `status`: `400` \| `404` \| `405`; \}

#### folderList

> **folderList**: readonly [`RouteFolder`](RouteFolder.md)[]

Folders that explain the status:
- `400`: the root folder;
- `404`: the deepest folders that the URL path reaches, in the order of the walk, without those that hold another one;
- `405`: the folders of the route that owns the URL path, that one first.

#### paramMap

> **paramMap**: [`RouteParamMap`](RouteParamMap.md)

Values of the parameters of the path of the first folder.

#### status

> **status**: `400` \| `404` \| `405`

Why no file answers the URL path: `400` when a segment is not valid percent-encoding, `404` when no route covers the URL path, and `405` when the route that owns the URL path lacks the method.
