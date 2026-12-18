[**serware**](../README.md)

***

[serware](../README.md) / log

# Function: log()

> **log**\<`Payload`\>(`options`): [`Handler`](../type-aliases/Handler.md)

Defined in: [handlers/log.ts:9](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/handlers/log.ts#L9)

Logs the requests, and their responses once the next handlers have responded.

## Type Parameters

### Payload

`Payload`

## Parameters

### options

[`LogOptions`](../type-aliases/LogOptions.md)\<`Payload`\>

The loggers.

## Returns

[`Handler`](../type-aliases/Handler.md)

A handler.
