[**serware**](../README.md)

***

[serware](../README.md) / stop

# Function: stop()

> **stop**(`request`): `Promise`\<[`Response`](../interfaces/Response.md)\>

Defined in: [handlers/stop.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/stop.ts#L9)

Responds with the response of the request as it is, without passing the request on to the next handler.

## Parameters

### request

[`Request`](../interfaces/Request.md)

The request.

## Returns

`Promise`\<[`Response`](../interfaces/Response.md)\>

The response of the request.
