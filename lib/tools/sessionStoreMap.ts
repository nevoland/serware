import type { Session, Store } from "../types.ts";

/**
 * Returns a store that keeps the sessions in memory, for the `session` handler.
 *
 * @returns A session store.
 */
export function sessionStoreMap(): Store<string, Session> {
  const sessions = new Map<string, Session>();
  return {
    async delete(key) {
      sessions.delete(key);
    },
    async get(key) {
      return Promise.resolve(sessions.get(key));
    },
    async has(key) {
      return Promise.resolve(sessions.has(key));
    },
    async set(key, value) {
      sessions.set(key, value);
    },
  };
}
