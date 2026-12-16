/**
 * Store of values by key, such as a `Map` or the store that `sessionStoreMap` returns. Its methods can return promises.
 */
export type Store<Key, Value> = {
  delete(key: Key): unknown;
  get(key: Key): Value | undefined | Promise<Value | undefined>;
  has(key: Key): boolean | Promise<boolean>;
  set(key: Key, value: Value): unknown;
};
