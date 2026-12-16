import { extname } from "path";
import { Worker } from "worker_threads";

import { debounce } from "lodash-es";

import type { ReloadOptions } from "../types.ts";

// Same extension as this module: `.ts` when run from the sources, `.js` once built
const WORKER_MODULE = new URL(
  `./reloadWorker${extname(new URL(import.meta.url).pathname)}`,
  import.meta.url,
);

/**
 * Starts the module at `modulePath` in a worker thread once the `watcher` is ready, and restarts it when the `watcher` reports a file change, once no other change happened during `delay`.
 *
 * @param options The options.
 */
export function reload({
  modulePath,
  watcher,
  onReload,
  delay = 1000,
}: ReloadOptions) {
  let worker: Worker | null = null;
  async function reloadServer(modulePath: string) {
    if (worker) {
      await request(worker, "close");
      await terminate(worker);
    }
    worker = new Worker(WORKER_MODULE, {
      workerData: modulePath,
    });
    worker.on("error", (error) => {
      console.error(error);
      worker = null;
    });
    const response = await request(worker);
    if (response.type === "error") {
      console.error(response.value);
      await terminate(worker);
      worker = null;
    }
  }
  watcher.on("ready", async () => {
    await reloadServer(modulePath);
    watcher.on(
      "change",
      debounce(async (path: string) => {
        if (onReload) {
          onReload(path);
        }
        reloadServer(`${modulePath}`);
      }, delay),
    );
  });
}

/**
 * Message that the worker sends once it handled a command.
 */
type WorkerMessage = {
  type: "error" | "success";
  value?: string;
};

async function request(
  worker: Worker,
  command?: string,
): Promise<WorkerMessage> {
  const response = new Promise<string>((resolve) => {
    worker.once("message", resolve);
  });
  if (command != null) {
    worker.postMessage(command);
  }
  return JSON.parse(await response);
}

async function terminate(worker: Worker) {
  try {
    return await worker.terminate();
  } catch {
    // Ignore
  }
}
