import { Duplex } from "stream";

/**
 * Socket that keeps the chunks written to it, to test handlers without a network connection.
 */
export class MockSocket extends Duplex {
  bufferSize: number;
  bytesRead: number;
  bytesWritten: number;
  /**
   * Chunks written to the socket.
   */
  chunks: Buffer[];
  connecting: boolean;
  localAddress: string;
  localPort: number;
  pending: boolean;
  remoteAddress: string;
  remoteFamily: string;
  remotePort: number;

  constructor() {
    super();
    this.bufferSize = 4096;
    this.bytesRead = 0;
    this.bytesWritten = 0;
    this.connecting = false;
    this.pending = false;
    this.localAddress = "127.0.0.1";
    this.localPort = 80;
    this.remoteAddress = "127.0.0.1";
    this.remoteFamily = "IPv4";
    this.remotePort = 80;
    this.chunks = [];
  }

  _write(
    chunk: Buffer,
    _encoding: BufferEncoding,
    callback: (error?: Error | null) => void,
  ) {
    this.chunks.push(chunk);
    callback(null);
  }

  address() {
    return {
      address: "127.0.0.1",
      family: "IPv4",
      port: 80,
    };
  }

  connect() {
    return this;
  }

  ref() {
    return this;
  }

  setKeepAlive() {
    return this;
  }

  setNoDelay() {
    return this;
  }

  setTimeout(_delay: number, _callback?: () => void) {
    return this;
  }

  unref() {
    return this;
  }
}
