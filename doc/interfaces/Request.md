[**serware**](../README.md)

***

[serware](../README.md) / Request

# Interface: Request

Defined in: [types/Request.ts:12](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L12)

Request handled by the handlers: the incoming message of the Node HTTP server, with the properties that the adapters and the handlers set.

## Extends

- `IncomingMessage`

## Properties

### connect?

> `optional` **connect?**: \<`Client`\>(`server`) => `Promise`\<`Client`\> \| `undefined`

Defined in: [types/Request.ts:16](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L16)

Opens a WebSocket connection with the `server`, such as a `WebSocketServer` of the `ws` package, and resolves with the connected client. Set by `onUpgrade` on upgrade requests.

#### Type Parameters

##### Client

`Client`

#### Parameters

##### server

###### handleUpgrade

#### Returns

`Promise`\<`Client`\> \| `undefined`

***

### cookies?

> `optional` **cookies?**: `Record`\<`string`, `string` \| `undefined`\>

Defined in: [types/Request.ts:27](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L27)

Cookie values, by cookie name. Set by `getCookies`.

***

### href?

> `optional` **href?**: `URL`

Defined in: [types/Request.ts:31](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L31)

Parsed URL of the request. Set by `setHref`.

***

### matches?

> `optional` **matches?**: `Record`\<`string`, `string` \| `undefined`\>

Defined in: [types/Request.ts:35](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L35)

Values of the URL groups matched by `matchUrl`, by group name.

***

### method

> **method**: `string`

Defined in: [types/Request.ts:39](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L39)

Method of the request, such as `GET`. Always set on the requests of an HTTP server.

#### Overrides

`IncomingMessage.method`

***

### params?

> `optional` **params?**: [`RouteParamMap`](../type-aliases/RouteParamMap.md)

Defined in: [types/Request.ts:43](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L43)

Decoded values of the parameters of the route that `routeFolder` matched, by parameter name: a list of segments for a catch-all. Set by `routeFolder`.

***

### pathname?

> `optional` **pathname?**: `string`

Defined in: [types/Request.ts:47](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L47)

Part of the URL path that remains to be routed. Set by `setHref`, then shortened by `routeUrl` and `matchUrl` for the handler of the matched route, and set by `routeFolder` to the part that a catch-all covers.

***

### respond

> **respond**: [`Respond`](../type-aliases/Respond.md)

Defined in: [types/Request.ts:51](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L51)

Returns the response of this request. Set by the adapters.

***

### session?

> `optional` **session?**: [`Session`](../type-aliases/Session.md) \| `null`

Defined in: [types/Request.ts:55](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L55)

Session values, or `null` if there is no session. Set by the `session` handler.

***

### url

> **url**: `string`

Defined in: [types/Request.ts:59](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/Request.ts#L59)

URL of the request, as in its request line. Always set on the requests of an HTTP server.

#### Overrides

`IncomingMessage.url`
