[**serware**](../README.md)

***

[serware](../README.md) / createRouteTree

# Function: createRouteTree()

> **createRouteTree**(`entryList`, `options?`): [`RouteFolder`](../type-aliases/RouteFolder.md)

Defined in: tools/createRouteTree.ts:22

Builds the tree of the routes of the `entryList`, which `matchRoute` walks to match URL paths. Folders give the URL path, and files answer it.

Groups are removed from the paths of the entries, so `(public)/posts/GET.ts` and `(signed-in)/posts/POST.ts` are both files of the folder `posts`. Each folder keeps its `_middleware`, `_error` and `_404` files in its `handlerMap`, and its subfolders and other files in its `childrenList`, sorted by precedence:
1. text, then optional text: `about`, `{admin}`;
2. parameter with text, most literal characters first, then its optional form: `[slug]_preview.html`, `{[slug]_preview.html}`;
3. parameter, then optional parameter: `[id]`, `{[locale]}`;
4. catch-all, then optional catch-all: `[...path]`, `{[...path]}`.

Ties go by name, files first. The name of a file is its base name, without its last extension. Literal text is percent-decoded once the brackets are parsed, so `%5Bspecial%5D` matches the segment `[special]`.

## Parameters

### entryList

readonly [`RouteEntry`](../type-aliases/RouteEntry.md)[]

The modules of the route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions.

### options?

[`CreateRouteTreeOptions`](../type-aliases/CreateRouteTreeOptions.md) = `{}`

The options.

## Returns

[`RouteFolder`](../type-aliases/RouteFolder.md)

The root folder of the tree.

## Throws

If two files have the same path once groups and extensions are removed, if two names of a folder have the same pattern, if a parameter name is used twice along a path or is not a JavaScript identifier, if a catch-all folder has subfolders, or if a bracket, brace or parenthesis is out of place.
