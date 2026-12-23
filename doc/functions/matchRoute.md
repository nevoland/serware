[**serware**](../README.md)

***

[serware](../README.md) / matchRoute

# Function: matchRoute()

> **matchRoute**(`root`, `path`, `method?`): [`RouteMatch`](../type-aliases/RouteMatch.md)

Defined in: tools/matchRoute.ts:23

Matches the URL `path` against the tree of routes made by `createRouteTree`, from its `root` folder.

The path is read one segment at a time: at each folder, the walk goes down the first child, in order of precedence, whose `match` passes the decoded segment. A file must also end the path. A catch-all folder covers every remaining segment but the last, which names a file, and a catch-all file covers them all. An optional name is tried with a segment, then without one. The walk steps back when a branch ends before the path does. One trailing slash is ignored, and an encoded slash stays inside its segment.

With a `method`, as on a server, the path leads to a folder and the method to one of its files. A folder holding files is a route, and the first route that the walk reaches owns the path: when it lacks the method, the walk only goes on to the folders that make one route with it, which are those whose paths are the same once absent optional names are left out, whatever their braces and parameter names. If none of them has the method, the match is a `405`.

Without a `method`, as in a browser, the last segment names a file.

When nothing matches, the match is a `404` that lists the folders that the walk entered after the most segments, without those that hold another one. When a segment is not valid percent-encoding, the match is a `400` that lists the root folder.

## Parameters

### root

[`RouteFolder`](../type-aliases/RouteFolder.md)

The root folder of the tree.

### path

`string`

The URL path to match, such as `/api/users/42`.

### method?

`string`

The method of the request, such as `GET`, if any.

## Returns

[`RouteMatch`](../type-aliases/RouteMatch.md)

The file that answers the path, with the values of its parameters, or the folders that explain why none does.
