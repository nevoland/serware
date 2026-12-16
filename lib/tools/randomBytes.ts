import { randomBytes as baseRandomBytes } from "crypto";
import { promisify } from "util";

/**
 * Resolves with a buffer of `size` cryptographically strong random bytes.
 */
export const randomBytes: (size: number) => Promise<Buffer> =
  promisify(baseRandomBytes);
