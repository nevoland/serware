import type { CreateRouteTreeOptions } from "../types/CreateRouteTreeOptions.ts";
import type { RouteEntry } from "../types/RouteEntry.ts";
import type { RouteFile } from "../types/RouteFile.ts";
import type { RouteFolder } from "../types/RouteFolder.ts";

/**
 * Builds the tree of the routes of the `entryList`, which `matchRoute` walks to match URL paths. Folders give the URL path, and files answer it.
 *
 * Groups are removed from the paths of the entries, so `(public)/posts/GET.ts` and `(signed-in)/posts/POST.ts` are both files of the folder `posts`. Each folder keeps its `_middleware`, `_error` and `_404` files in its `handlerMap`, and its subfolders and other files in its `childrenList`, sorted by precedence:
 * 1. text, then optional text: `about`, `{admin}`;
 * 2. parameter with text, most literal characters first, then its optional form: `[slug]_preview.html`, `{[slug]_preview.html}`;
 * 3. parameter, then optional parameter: `[id]`, `{[locale]}`;
 * 4. catch-all, then optional catch-all: `[...path]`, `{[...path]}`.
 *
 * Ties go by name, files first. The name of a file is its base name, without its last extension. Literal text is percent-decoded once the brackets are parsed, so `%5Bspecial%5D` matches the segment `[special]`.
 *
 * @param entryList The modules of the route folder, as listed by `vite-plugin-module-list` in dynamic mode, with extensions.
 * @param options The options.
 * @returns The root folder of the tree.
 * @throws If two files have the same path once groups and extensions are removed, if two names of a folder have the same pattern, if a parameter name is used twice along a path or is not a JavaScript identifier, if a catch-all folder has subfolders, or if a bracket, brace or parenthesis is out of place.
 */
export function createRouteTree(
  entryList: readonly RouteEntry[],
  { prefix = "" }: CreateRouteTreeOptions = {},
): RouteFolder {
  const root = draftFolder(ROOT_NAME, "", new Set());
  entryList.forEach((entry) => {
    addEntry(root, entry, prefix);
  });
  return routeFolderFromDraft(root, undefined);
}

/**
 * What `matchRoute` reads to walk the children of a folder, by folder. Internal to the routing functions.
 */
export const routeFolderInfoMap = new WeakMap<RouteFolder, RouteFolderInfo>();

/**
 * What `matchRoute` reads to walk the children of a folder. Internal to the routing functions.
 */
export type RouteFolderInfo = {
  /**
   * Information about each child of the folder, in the order of `childrenList`.
   */
  childInfoList: readonly RouteChildInfo[];
  /**
   * Whether the folder holds files, which makes it a route when matching with a method.
   */
  hasFile: boolean;
};

/**
 * What `matchRoute` reads to walk a child of a folder. Internal to the routing functions.
 */
export type RouteChildInfo = {
  /**
   * Name of the parameter of a catch-all, which covers several segments.
   */
  catchAllName: string | undefined;
  /**
   * Whether the `match` of the child has named groups.
   */
  hasParameter: boolean;
  /**
   * Whether the name of the child is optional.
   */
  isOptional: boolean;
  /**
   * Pattern of the name of the child, without parameter names and braces, which tells which folders make one route.
   */
  pattern: string;
};

/**
 * Returns the base name of the file at `path`: its name without its last extension.
 *
 * @param path The path of the file.
 * @returns The base name of the file.
 */
export function baseNameFromPath(path: string): string {
  const fileName = path.slice(path.lastIndexOf("/") + 1);
  const extensionIndex = fileName.lastIndexOf(".");
  return extensionIndex > 0 ? fileName.slice(0, extensionIndex) : fileName;
}

const TEXT = 0;
const PARAMETER_WITH_TEXT = 1;
const PARAMETER = 2;
const CATCH_ALL = 3;

const HANDLER_NAME_LIST: readonly string[] = ["_404", "_error", "_middleware"];

const CATCH_ALL_PATTERN = /^\[\.\.\.([^[\]]*)\]$/;
const IDENTIFIER_PATTERN = /^[\p{ID_Start}$_][\p{ID_Continue}$‌‍]*$/u;
const PARAMETER_SPLIT_PATTERN = /\[([^[\]]*)\]/;
const RESERVED_CHARACTER_PATTERN = /[()[\]{}]/;
const SYNTAX_CHARACTER_PATTERN = /[$()*+./?[\\\]^{|}]/g;

/**
 * Parsed name of a folder or a file.
 */
type Name = {
  catchAllName: string | undefined;
  isOptional: boolean;
  kind:
    | typeof TEXT
    | typeof PARAMETER_WITH_TEXT
    | typeof PARAMETER
    | typeof CATCH_ALL;
  literalLength: number;
  parameterNameList: readonly string[];
  pattern: string;
  source: string;
};

const ROOT_NAME: Name = {
  catchAllName: undefined,
  isOptional: false,
  kind: TEXT,
  literalLength: 0,
  parameterNameList: [],
  pattern: "^$",
  source: "^$",
};

type DraftFile = {
  entry: RouteEntry;
  fileName: string;
  name: Name;
};

type DraftFolder = {
  fileMap: Map<string, DraftFile>;
  folderMap: Map<string, DraftFolder>;
  handlerMap: Map<string, DraftFile>;
  name: Name;
  parameterNameSet: ReadonlySet<string>;
  path: string;
  patternMap: Map<string, { entryPath: string; rawName: string }>;
};

type DraftChild =
  | { draft: DraftFile; isFolder: false; name: Name; rawName: string }
  | { draft: DraftFolder; isFolder: true; name: Name; rawName: string };

function draftFolder(
  name: Name,
  path: string,
  parameterNameSet: ReadonlySet<string>,
): DraftFolder {
  return {
    fileMap: new Map(),
    folderMap: new Map(),
    handlerMap: new Map(),
    name,
    parameterNameSet,
    path,
    patternMap: new Map(),
  };
}

function addEntry(root: DraftFolder, entry: RouteEntry, prefix: string) {
  const { path } = entry;
  if (!path.startsWith(prefix)) {
    throw new Error(`The path "${path}" does not start with "${prefix}"`);
  }
  const rawNameList = path.slice(prefix.length).split("/");
  const fileName = rawNameList.pop()!;
  const folder = rawNameList.reduce((parent, rawName) => {
    const name = parseName(rawName, path);
    return name === undefined
      ? parent
      : draftSubfolder(parent, rawName, name, path);
  }, root);
  addFile(folder, fileName, entry);
}

function draftSubfolder(
  parent: DraftFolder,
  rawName: string,
  name: Name,
  entryPath: string,
): DraftFolder {
  const existingFolder = parent.folderMap.get(rawName);
  if (existingFolder !== undefined) {
    return existingFolder;
  }
  if (parent.name.kind === CATCH_ALL) {
    throw new Error(
      `The catch-all folder "${parent.path}" has a subfolder in "${entryPath}"`,
    );
  }
  checkPattern(parent, rawName, name, entryPath);
  checkParameterNameList(parent, name, entryPath);
  const folder = draftFolder(
    name,
    joinPath(parent.path, rawName),
    new Set([...parent.parameterNameSet, ...name.parameterNameList]),
  );
  parent.folderMap.set(rawName, folder);
  return folder;
}

function addFile(folder: DraftFolder, fileName: string, entry: RouteEntry) {
  const rawName = baseNameFromPath(fileName);
  const name = parseName(rawName, entry.path);
  if (name === undefined) {
    throw new Error(`The group "${rawName}" names a file in "${entry.path}"`);
  }
  const isHandler = HANDLER_NAME_LIST.includes(rawName);
  const fileMap = isHandler ? folder.handlerMap : folder.fileMap;
  const existingFile = fileMap.get(rawName);
  if (existingFile !== undefined) {
    throw new Error(
      `"${existingFile.entry.path}" and "${entry.path}" have the same path "${joinPath(folder.path, rawName)}"`,
    );
  }
  if (!isHandler) {
    checkPattern(folder, rawName, name, entry.path);
    checkParameterNameList(folder, name, entry.path);
  }
  fileMap.set(rawName, { entry, fileName, name });
}

/**
 * Throws if another child of the `folder` has the same pattern as the `name`, under another raw name.
 */
function checkPattern(
  folder: DraftFolder,
  rawName: string,
  name: Name,
  entryPath: string,
) {
  const key = `${name.isOptional ? "?" : ""}${name.pattern}`;
  const existingChild = folder.patternMap.get(key);
  if (existingChild === undefined) {
    folder.patternMap.set(key, { entryPath, rawName });
    return;
  }
  if (existingChild.rawName !== rawName) {
    throw new Error(
      `"${existingChild.rawName}" and "${rawName}" have the same pattern in "${existingChild.entryPath}" and "${entryPath}"`,
    );
  }
}

/**
 * Throws if a parameter of the `name` is already used along the path of the `folder`.
 */
function checkParameterNameList(
  folder: DraftFolder,
  name: Name,
  entryPath: string,
) {
  const usedParameterName = name.parameterNameList.find((parameterName) =>
    folder.parameterNameSet.has(parameterName),
  );
  if (usedParameterName !== undefined) {
    throw new Error(
      `The parameter "${usedParameterName}" is used twice along "${entryPath}"`,
    );
  }
}

/**
 * Parses the `rawName` of a folder or a file, or returns `undefined` for a group.
 */
function parseName(rawName: string, entryPath: string): Name | undefined {
  if (rawName === "") {
    throw new Error(`Empty name in "${entryPath}"`);
  }
  if (rawName.startsWith("(")) {
    if (
      rawName.length < 3 ||
      !rawName.endsWith(")") ||
      RESERVED_CHARACTER_PATTERN.test(rawName.slice(1, -1))
    ) {
      throw misplacedCharacterError(rawName, entryPath);
    }
    return undefined;
  }
  if (rawName.startsWith("{")) {
    const innerName = rawName.slice(1, -1);
    if (
      !rawName.endsWith("}") ||
      innerName === "" ||
      innerName.startsWith("(") ||
      innerName.startsWith("{")
    ) {
      throw misplacedCharacterError(rawName, entryPath);
    }
    return {
      ...parsePlainName(innerName, rawName, entryPath),
      isOptional: true,
    };
  }
  return parsePlainName(rawName, rawName, entryPath);
}

/**
 * Parses a `name` without braces, which is the `rawName` or its content.
 */
function parsePlainName(
  name: string,
  rawName: string,
  entryPath: string,
): Name {
  if (name.startsWith("[...")) {
    const catchAllMatch = CATCH_ALL_PATTERN.exec(name);
    if (catchAllMatch == null) {
      throw misplacedCharacterError(rawName, entryPath);
    }
    const parameterName = checkedParameterName(catchAllMatch[1]!, entryPath);
    return {
      catchAllName: parameterName,
      isOptional: false,
      kind: CATCH_ALL,
      literalLength: 0,
      parameterNameList: [parameterName],
      pattern: "[...]",
      source: `^(?<${parameterName}>.+)$`,
    };
  }
  // Texts at even indexes, parameter names at odd ones
  const partList = name.split(PARAMETER_SPLIT_PATTERN);
  const textList = partList.filter((_, index) => index % 2 === 0);
  const rawParameterNameList = partList.filter((_, index) => index % 2 === 1);
  if (
    textList.some((text) => RESERVED_CHARACTER_PATTERN.test(text)) ||
    // Two parameters with no text between them
    textList.slice(1, -1).includes("") ||
    // A catch-all among text
    rawParameterNameList.some((parameterName) =>
      parameterName.startsWith("..."),
    )
  ) {
    throw misplacedCharacterError(rawName, entryPath);
  }
  const parameterNameList = rawParameterNameList.map((parameterName) =>
    checkedParameterName(parameterName, entryPath),
  );
  const repeatedParameterName = parameterNameList.find(
    (parameterName, index) =>
      parameterNameList.indexOf(parameterName) !== index,
  );
  if (repeatedParameterName !== undefined) {
    throw new Error(
      `The parameter "${repeatedParameterName}" is used twice along "${entryPath}"`,
    );
  }
  const decodedTextList = textList.map((text) =>
    decodedText(text, rawName, entryPath),
  );
  const escapedTextList = decodedTextList.map((text) =>
    text.replace(SYNTAX_CHARACTER_PATTERN, "\\$&"),
  );
  return {
    catchAllName: undefined,
    isOptional: false,
    kind:
      parameterNameList.length === 0
        ? TEXT
        : textList.every((text) => text === "")
          ? PARAMETER
          : PARAMETER_WITH_TEXT,
    literalLength: decodedTextList.reduce(
      (length, text) => length + text.length,
      0,
    ),
    parameterNameList,
    pattern: `^${escapedTextList.join("(.+)")}$`,
    source: `^${escapedTextList
      .map((text, index) =>
        index < parameterNameList.length
          ? `${text}(?<${parameterNameList[index]}>.+)`
          : text,
      )
      .join("")}$`,
  };
}

function checkedParameterName(parameterName: string, entryPath: string) {
  if (!IDENTIFIER_PATTERN.test(parameterName)) {
    throw new Error(
      `The parameter name "${parameterName}" in "${entryPath}" is not a JavaScript identifier`,
    );
  }
  if (parameterName === "__proto__") {
    throw new Error(
      `The parameter name "__proto__" in "${entryPath}" is not allowed`,
    );
  }
  return parameterName;
}

function decodedText(text: string, rawName: string, entryPath: string) {
  try {
    return decodeURIComponent(text);
  } catch {
    throw new Error(
      `Invalid percent-encoding in "${rawName}" of "${entryPath}"`,
    );
  }
}

function misplacedCharacterError(rawName: string, entryPath: string) {
  return new Error(
    `A bracket, brace or parenthesis is out of place in "${rawName}" of "${entryPath}"`,
  );
}

function joinPath(folderPath: string, name: string) {
  return folderPath === "" ? name : `${folderPath}/${name}`;
}

function routeFolderFromDraft(
  draft: DraftFolder,
  parent: RouteFolder | undefined,
): RouteFolder {
  const childrenList: (RouteFile | RouteFolder)[] = [];
  const handlerMap: Record<string, RouteFile> = {};
  const folder: RouteFolder = {
    childrenList,
    handlerMap,
    match: new RegExp(draft.name.source, "su"),
    parent,
    path: draft.path,
  };
  draft.handlerMap.forEach((file, rawName) => {
    handlerMap[rawName] = routeFileFromDraft(file, folder);
  });
  const childList = [
    ...[...draft.fileMap].map(([rawName, file]): DraftChild => ({
      draft: file,
      isFolder: false,
      name: file.name,
      rawName,
    })),
    ...[...draft.folderMap].map(([rawName, childFolder]): DraftChild => ({
      draft: childFolder,
      isFolder: true,
      name: childFolder.name,
      rawName,
    })),
  ].sort(compareChildren);
  childrenList.push(
    ...childList.map((child) =>
      child.isFolder
        ? routeFolderFromDraft(child.draft, folder)
        : routeFileFromDraft(child.draft, folder),
    ),
  );
  routeFolderInfoMap.set(folder, {
    childInfoList: childList.map(({ name }) => ({
      catchAllName: name.catchAllName,
      hasParameter: name.parameterNameList.length > 0,
      isOptional: name.isOptional,
      pattern: name.pattern,
    })),
    hasFile: draft.fileMap.size > 0,
  });
  return folder;
}

function routeFileFromDraft(draft: DraftFile, parent: RouteFolder): RouteFile {
  return {
    match: new RegExp(draft.name.source, "su"),
    module: draft.entry.module,
    parent,
    path: joinPath(parent.path, draft.fileName),
  };
}

function compareChildren(a: DraftChild, b: DraftChild) {
  return (
    a.name.kind - b.name.kind ||
    Number(a.name.isOptional) - Number(b.name.isOptional) ||
    (a.name.kind === PARAMETER_WITH_TEXT
      ? b.name.literalLength - a.name.literalLength
      : 0) ||
    (a.rawName < b.rawName ? -1 : a.rawName > b.rawName ? 1 : 0) ||
    Number(a.isFolder) - Number(b.isFolder)
  );
}
