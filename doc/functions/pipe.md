[**serware**](../README.md)

***

[serware](../README.md) / pipe

# Function: pipe()

> **pipe**(...`streams`): `Promise`\<`unknown`\>

Defined in: [tools/pipe.ts:7](https://github.com/nevoland/serware/blob/a78cc7a6e4c078b9f93e47215e0856529154732d/lib/tools/pipe.ts#L7)

Pipes the `streams` into one another, in order, without ending the last one.

## Parameters

### streams

...\[`ReadableStream`, `...ReadWriteStream[]`, `WritableStream`\]

The streams: a readable stream, the transform streams, if any, and the writable stream.

## Returns

`Promise`\<`unknown`\>

A promise that resolves once the second to last stream ends, or rejects if one of the streams but the last one fails.
