/**
 * Pipes the `streams` into one another, in order, without ending the last one.
 *
 * @param streams The streams: a readable stream, the transform streams, if any, and the writable stream.
 * @returns A promise that resolves once the second to last stream ends, or rejects if one of the streams but the last one fails.
 */
export function pipe(
  ...streams: [
    NodeJS.ReadableStream,
    ...NodeJS.ReadWriteStream[],
    NodeJS.WritableStream,
  ]
): Promise<unknown> {
  if (streams.length < 2) {
    return Promise.resolve(streams[0]);
  }
  return new Promise((resolve, reject) => {
    const { length } = streams;
    const lastIndex = length - 1;
    let stream = streams[0];
    for (let i = 1; i < lastIndex; i++) {
      stream.on("error", reject);
      stream = stream.pipe(streams[i] as NodeJS.ReadWriteStream);
    }
    stream.pipe(streams[lastIndex] as NodeJS.WritableStream, { end: false });
    stream.on("end", resolve);
    stream.on("error", reject);
  });
}
