import { Buffer } from "buffer";
import { type IncomingMessage, ServerResponse } from "http";

import type { MockSocket } from "./MockSocket.ts";

/**
 * Server response that reads what was written to its `MockSocket`, to test handlers without a network connection.
 */
export class MockResponse extends ServerResponse {
  constructor(request: IncomingMessage) {
    super(request);
    this.sendDate = false;
  }

  /**
   * Resolves with the written response, once it is finished.
   *
   * @returns A promise that resolves with the written response, as text.
   */
  async toString(): Promise<string> {
    if (!this.writableFinished) {
      return await new Promise((resolve, reject) => {
        this.on("error", reject);
        this.on("finish", () => {
          resolve(toString(writtenChunks(this)));
        });
      });
    }
    return toString(writtenChunks(this));
  }

  /**
   * Resolves with the written response, once it is finished.
   *
   * @returns A promise that resolves with the written response, with its headers as text and its body in Base64.
   */
  async toBinary(): Promise<string> {
    if (!this.writableFinished) {
      return await new Promise((resolve, reject) => {
        this.on("error", reject);
        this.on("finish", () => {
          resolve(toBinary(writtenChunks(this)));
        });
      });
    }
    return toBinary(writtenChunks(this));
  }
}

function writtenChunks(response: ServerResponse) {
  return (response.socket as unknown as MockSocket).chunks;
}

function toString(chunks: Buffer[]) {
  return Buffer.concat(chunks).toString("utf8");
}

function toBinary(chunks: Buffer[]) {
  const { length } = chunks;
  let result = "";
  let headers = true;
  for (let i = 0; i < length; i++) {
    const chunk = chunks[i]!;
    if (headers) {
      const string = chunk.toString("utf8");
      result += string;
      if (string.indexOf("\r\n\r\n") !== -1) {
        headers = false;
      }
      continue;
    }
    result += chunk.toString("base64");
  }
  return result;
}
