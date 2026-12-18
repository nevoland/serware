import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";
import type { RouteMatch } from "../types/RouteMatch.ts";
import type { RouteParamMap } from "../types/RouteParamMap.ts";
import { type RouteChildInfo, routeFolderInfoMap } from "./createRouteTree.ts";

/**
 * Matches the URL `path` against the tree of routes made by `createRouteTree`, from its `root` folder.
 *
 * The path is read one segment at a time: at each folder, the walk goes down the first child, in order of precedence, whose `match` passes the decoded segment. A file must also end the path. A catch-all folder covers every remaining segment but the last, which names a file, and a catch-all file covers them all. An optional name is tried with a segment, then without one. The walk steps back when a branch ends before the path does. One trailing slash is ignored, and an encoded slash stays inside its segment.
 *
 * With a `method`, as on a server, the path leads to a folder and the method to one of its files. A folder holding files is a route, and the first route that the walk reaches owns the path: when it lacks the method, the walk only goes on to the folders that make one route with it, which are those whose paths are the same once absent optional names are left out, whatever their braces and parameter names. If none of them has the method, the match is a `405`.
 *
 * Without a `method`, as in a browser, the last segment names a file.
 *
 * When nothing matches, the match is a `404` that lists the folders that the walk entered after the most segments, without those that hold another one. When a segment is not valid percent-encoding, the match is a `400` that lists the root folder.
 *
 * @param root The root folder of the tree.
 * @param path The URL path to match, such as `/api/users/42`.
 * @param method The method of the request, such as `GET`, if any.
 * @returns The file that answers the path, with the values of its parameters, or the folders that explain why none does.
 */
export function matchRoute(
  root: RouteFolder,
  path: string,
  method?: string,
): RouteMatch {
  const segmentList = decodedSegmentList(path);
  if (segmentList === undefined) {
    return { folderList: [root], paramMap: {}, status: 400 };
  }
  const walk: Walk = {
    deepestIndex: -1,
    deepestList: [],
    method,
    owner: undefined,
    patternList: [],
    segmentList,
    stepList: [],
  };
  const match = walkFolder(walk, root, 0);
  if (match !== undefined) {
    return match;
  }
  const { deepestList, owner } = walk;
  if (owner !== undefined) {
    return {
      folderList: owner.folderList,
      paramMap: paramMapFromStepList(owner.stepList, segmentList),
      status: 405,
    };
  }
  const candidateList = deepestList.filter(
    ({ folder }) =>
      !deepestList.some((candidate) => holds(folder, candidate.folder)),
  );
  return {
    folderList: candidateList.map(({ folder }) => folder),
    paramMap: paramMapFromStepList(candidateList[0]!.stepList, segmentList),
    status: 404,
  };
}

/**
 * Folder or file on the branch that the walk follows, with the segments that it covers, from `start` to `end`. An absent optional name covers none.
 */
type Step = {
  end: number;
  info: RouteChildInfo;
  node: RouteFile | RouteFolder;
  start: number;
};

/**
 * Folder that the walk entered, with the branch that leads to it.
 */
type Candidate = {
  folder: RouteFolder;
  stepList: readonly Step[];
};

/**
 * State of a walk.
 */
type Walk = {
  /**
   * Number of segments after which the walk entered the folders of `deepestList`.
   */
  deepestIndex: number;
  /**
   * Folders that the walk entered after the most segments, in the order of the walk.
   */
  deepestList: Candidate[];
  method: string | undefined;
  /**
   * Route that owns the path, with the patterns of the present names along its branch.
   */
  owner:
    | {
        folderList: RouteFolder[];
        patternList: readonly string[];
        stepList: readonly Step[];
      }
    | undefined;
  /**
   * Patterns of the present names along the current branch.
   */
  patternList: string[];
  segmentList: readonly string[];
  /**
   * Current branch.
   */
  stepList: Step[];
};

function walkFolder(
  walk: Walk,
  folder: RouteFolder,
  index: number,
): RouteMatch | undefined {
  const { childInfoList, hasFile } = routeFolderInfoMap.get(folder)!;
  if (
    walk.method !== undefined &&
    hasFile &&
    index === walk.segmentList.length
  ) {
    if (!enterRoute(walk, folder)) {
      return undefined;
    }
  } else if (walk.owner === undefined) {
    enterFolder(walk, folder, index);
  }
  const { childrenList } = folder;
  const { length } = childrenList;
  for (let i = 0; i < length; i++) {
    const child = childrenList[i]!;
    const info = childInfoList[i]!;
    const match =
      "childrenList" in child
        ? walkSubfolder(walk, child, info, index)
        : matchFile(walk, child, info, index);
    if (match !== undefined) {
      return match;
    }
  }
  return undefined;
}

/**
 * Makes the `folder` the route that owns the path, or adds it to that route if it makes one route with it.
 *
 * @returns `false` if the `folder` is another route.
 */
function enterRoute(walk: Walk, folder: RouteFolder) {
  const { owner, patternList } = walk;
  if (owner === undefined) {
    walk.owner = {
      folderList: [folder],
      patternList: [...patternList],
      stepList: [...walk.stepList],
    };
    return true;
  }
  // The walk only follows the branches whose patterns start like those of the owner
  if (patternList.length !== owner.patternList.length) {
    return false;
  }
  if (!owner.folderList.includes(folder)) {
    owner.folderList.push(folder);
  }
  return true;
}

/**
 * Records the `folder` among the deepest folders that the walk entered, if it is one of them.
 */
function enterFolder(walk: Walk, folder: RouteFolder, index: number) {
  if (index > walk.deepestIndex) {
    walk.deepestIndex = index;
    walk.deepestList = [];
  } else if (
    index < walk.deepestIndex ||
    walk.deepestList.some((candidate) => candidate.folder === folder)
  ) {
    return;
  }
  walk.deepestList.push({ folder, stepList: [...walk.stepList] });
}

function walkSubfolder(
  walk: Walk,
  folder: RouteFolder,
  info: RouteChildInfo,
  index: number,
): RouteMatch | undefined {
  const { method, segmentList } = walk;
  const { length } = segmentList;
  if (info.catchAllName !== undefined) {
    // Every remaining segment but the last, which names a file, or all of them when the method names it
    const end = Math.max(index, method === undefined ? length - 1 : length);
    return (end > index || info.isOptional) &&
      everyMatch(folder.match, segmentList, index, end)
      ? enterSubfolder(walk, folder, info, index, end)
      : undefined;
  }
  const match =
    index < length && folder.match.test(segmentList[index]!)
      ? enterSubfolder(walk, folder, info, index, index + 1)
      : undefined;
  return (
    match ??
    (info.isOptional
      ? enterSubfolder(walk, folder, info, index, index)
      : undefined)
  );
}

function enterSubfolder(
  walk: Walk,
  folder: RouteFolder,
  info: RouteChildInfo,
  start: number,
  end: number,
): RouteMatch | undefined {
  const { owner, patternList, stepList } = walk;
  const isPresent = end > start;
  if (isPresent) {
    if (
      owner !== undefined &&
      owner.patternList[patternList.length] !== info.pattern
    ) {
      // Another route
      return undefined;
    }
    patternList.push(info.pattern);
  }
  stepList.push({ end, info, node: folder, start });
  const match = walkFolder(walk, folder, end);
  stepList.pop();
  if (isPresent) {
    patternList.pop();
  }
  return match;
}

function matchFile(
  walk: Walk,
  file: RouteFile,
  info: RouteChildInfo,
  index: number,
): RouteMatch | undefined {
  const { method, segmentList } = walk;
  const { length } = segmentList;
  if (method !== undefined) {
    return index === length && file.match.test(method)
      ? answer(walk, file, info, index, index)
      : undefined;
  }
  if (info.catchAllName !== undefined) {
    return (index < length || info.isOptional) &&
      everyMatch(file.match, segmentList, index, length)
      ? answer(walk, file, info, index, length)
      : undefined;
  }
  if (index === length - 1 && file.match.test(segmentList[index]!)) {
    return answer(walk, file, info, index, length);
  }
  return index === length && info.isOptional
    ? answer(walk, file, info, index, index)
    : undefined;
}

function answer(
  walk: Walk,
  file: RouteFile,
  info: RouteChildInfo,
  start: number,
  end: number,
): RouteMatch {
  return {
    file,
    paramMap: paramMapFromStepList(
      [...walk.stepList, { end, info, node: file, start }],
      walk.segmentList,
    ),
    status: 200,
  };
}

function paramMapFromStepList(
  stepList: readonly Step[],
  segmentList: readonly string[],
): RouteParamMap {
  return stepList.reduce<RouteParamMap>(
    (paramMap, { end, info, node, start }) => {
      if (info.catchAllName !== undefined) {
        paramMap[info.catchAllName] = segmentList.slice(start, end);
      } else if (info.hasParameter && end > start) {
        Object.assign(paramMap, node.match.exec(segmentList[start]!)?.groups);
      }
      return paramMap;
    },
    {},
  );
}

function everyMatch(
  match: RegExp,
  segmentList: readonly string[],
  start: number,
  end: number,
) {
  return segmentList.slice(start, end).every((segment) => match.test(segment));
}

/**
 * Returns `true` if the `folder` holds the `other` folder, directly or not.
 */
function holds(folder: RouteFolder, other: RouteFolder): boolean {
  const { parent } = other;
  return parent !== undefined && (parent === folder || holds(folder, parent));
}

/**
 * Splits the `path` into decoded segments, ignoring one trailing slash, or returns `undefined` if a segment is not valid percent-encoding.
 */
function decodedSegmentList(path: string): string[] | undefined {
  const trimmedPath = path
    .replace(LEADING_SLASH_PATTERN, "")
    .replace(TRAILING_SLASH_PATTERN, "");
  if (trimmedPath === "") {
    return [];
  }
  try {
    return trimmedPath.split("/").map((segment) => decodeURIComponent(segment));
  } catch {
    return undefined;
  }
}

const LEADING_SLASH_PATTERN = /^\//;
const TRAILING_SLASH_PATTERN = /\/$/;
