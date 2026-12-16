/**
 * Options of `reload`.
 */
export type ReloadOptions = {
  /**
   * Delay, in milliseconds, without file change after which the module is restarted. Defaults to `1000`.
   */
  delay?: number;
  /**
   * Path of the module to run in a worker thread. Its default export is called to start it, and can return a function, or a promise that resolves with a function, that stops it.
   */
  modulePath: string;
  /**
   * Called with the `path` of the changed file before the module is restarted.
   */
  onReload?: (path: string) => void;
  /**
   * File watcher, such as the one `chokidar.watch()` returns. Its `ready` event starts the module, and its `change` events restart it.
   */
  watcher: {
    on(
      eventName: "change" | "ready",
      listener: (path: string) => void,
    ): unknown;
  };
};
