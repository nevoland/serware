import { parentPort, workerData } from "worker_threads";

const modulePath: string = workerData;

async function main() {
  const module = await import(modulePath);
  let close: (() => unknown) | undefined;
  try {
    close = await Promise.resolve(
      typeof module.default === "function"
        ? module.default()
        : module.default?.default &&
            typeof module.default.default === "function"
          ? module.default.default()
          : module(),
    );
  } catch (error) {
    const thrownError = error as Error;
    respond("error", `${thrownError.toString()}${thrownError.stack ?? ""}`);
    return;
  }
  respond("success");
  parentPort!.on("message", async (command) => {
    switch (command) {
      case "close": {
        if (close) {
          await close();
        }
        respond("success");
        break;
      }
      default:
      // Ignore
    }
  });
}

function respond(type: "error" | "success", value?: string) {
  return parentPort!.postMessage(
    JSON.stringify({
      type,
      value,
    }),
  );
}

main();
