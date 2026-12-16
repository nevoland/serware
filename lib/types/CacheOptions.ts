import type { CacheEntry } from "./CacheEntry.ts";
import type { Request } from "./Request.ts";
import type { Store } from "./Store.ts";

/**
 * Options of the `cache` handler.
 */
export type CacheOptions = {
  /**
   * Returns `false` to skip the cache for the `request`. Defaults to always returning `true`.
   */
  shouldCache?: (request: Request) => boolean;
  /**
   * Store of the cached responses, by request. Use `keyTransform` to store them by another key, such as the URL.
   */
  store: Pick<Store<Request, CacheEntry>, "get" | "has" | "set">;
};
