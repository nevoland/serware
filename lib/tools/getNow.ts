/**
 * Returns the current time, in milliseconds since the Unix epoch. If the `NODE_ENV` environment variable is `test`, it always returns the same time, so that the outputs that depend on it do not change from one test run to another.
 */
export const getNow: () => number =
  process.env.NODE_ENV === "test"
    ? function getNow() {
        return 451447200000;
      }
    : function getNow() {
        return Date.now();
      };
