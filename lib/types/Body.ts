/**
 * Body of a response: a string, a buffer, a readable stream, or an iterable or asynchronous iterable of strings or buffers.
 */
export type Body =
  | string
  | Buffer
  | NodeJS.ReadableStream
  | Iterable<string | Buffer>
  | AsyncIterable<string | Buffer>;
