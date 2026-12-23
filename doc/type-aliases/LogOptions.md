[**serware**](../README.md)

***

[serware](../README.md) / LogOptions

# Type Alias: LogOptions\<Payload\>

> **LogOptions**\<`Payload`\> = `object`

Defined in: [types/LogOptions.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/LogOptions.ts#L7)

Options of the `log` handler.

## Type Parameters

### Payload

`Payload`

## Properties

### request?

> `optional` **request?**: (`request`) => `Payload` \| `Promise`\<`Payload`\>

Defined in: [types/LogOptions.ts:11](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/LogOptions.ts#L11)

Logs the `request`, and returns a value that is passed on to the `response` logger.

#### Parameters

##### request

[`Request`](../interfaces/Request.md)

#### Returns

`Payload` \| `Promise`\<`Payload`\>

***

### response?

> `optional` **response?**: (`response`, `payload`) => `unknown`

Defined in: [types/LogOptions.ts:15](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/types/LogOptions.ts#L15)

Logs the `response`, with the value returned by the `request` logger, if any.

#### Parameters

##### response

[`Response`](../interfaces/Response.md)

##### payload

`Payload` \| `undefined`

#### Returns

`unknown`
