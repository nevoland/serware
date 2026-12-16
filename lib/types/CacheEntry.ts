import type { Body } from "./Body.ts";
import type { RespondOptions } from "./RespondOptions.ts";

/**
 * Response stored by the `cache` handler.
 */
export type CacheEntry = Omit<RespondOptions, "body"> & {
  /**
   * Body of the response, or a promise that resolves with it while the response is written.
   */
  body?: Body | Promise<Buffer>;
  /**
   * Set to `false` by the `cache` handler.
   */
  compress?: boolean;
};
