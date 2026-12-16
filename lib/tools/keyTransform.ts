import type { Store } from "../types.ts";

/**
 * Returns a function that wraps a store into a store that transforms the keys with `transform`, such as to store the responses that `cache` stores by URL instead of by request.
 *
 * @param transform Returns the key to use in the wrapped store.
 * @returns A function that wraps a store.
 */
export function keyTransform<Key, StoreKey>(transform: (key: Key) => StoreKey) {
  return <Value>(store: Store<StoreKey, Value>): Store<Key, Value> => ({
    delete(key) {
      return store.delete(transform(key));
    },
    get(key) {
      return store.get(transform(key));
    },
    has(key) {
      return store.has(transform(key));
    },
    set(key, value) {
      return store.set(transform(key), value);
    },
  });
}
