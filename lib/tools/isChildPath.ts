import { isAbsolute, relative } from "path";

/**
 * Returns `true` if the `current` path is the `parent` path or one of its descendants.
 *
 * @param parent The path of the parent folder.
 * @param current The path to check.
 * @returns `true` if the `current` path is within the `parent` path.
 */
export function isChildPath(parent: string, current: string) {
  const path = relative(parent, current);
  return !path.startsWith("..") && !isAbsolute(path);
}
