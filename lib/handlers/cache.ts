import { Buffer } from "buffer";
import { PassThrough } from "stream";
import { types } from "util";

import { stubTrue } from "lodash-es";

import type { CacheOptions, Handler } from "../types.ts";

const { isPromise } = types;

/**
 * Responds with the response stored in the `store` for the request, if any. Otherwise, gets the response from the next handler and stores its status code, its headers, and a copy of its body once it is written.
 *
 * @param options The options.
 * @returns A handler.
 */
export function cache({
  store,
  shouldCache = stubTrue,
}: CacheOptions): Handler {
  return async function cache(request, next) {
    if (!shouldCache(request)) {
      return await next(request);
    }
    if (await store.has(request)) {
      const cache = (await store.get(request))!;
      if (isPromise(cache.body)) {
        cache.body = await cache.body;
        await store.set(request, cache);
      }
      return await request.respond({ ...cache, body: cache.body });
    }
    const response = await next(request);
    const tube = new PassThrough();
    response.tube = tube;
    await store.set(request, {
      body: buffer(tube),
      charset: null,
      compress: false,
      headers: response.getHeaders(),
      statusCode: response.statusCode,
    });
    return response;
  };
}

function buffer(tube: PassThrough) {
  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    tube
      .on("error", reject)
      .on("data", (chunk: Buffer) => {
        chunks.push(chunk);
      })
      .on("end", () => {
        resolve(Buffer.concat(chunks));
      });
  });
}
