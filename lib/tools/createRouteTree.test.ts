import { expect, test } from "vitest";

import type { RouteEntry, RouteFile, RouteFolder } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";

test("builds a folder or a file per name, without groups", () => {
  const root = createRouteTree(
    entryListFromPathList([
      "routes/GET.ts",
      "routes/_middleware.ts",
      "routes/(internal)/metrics/GET.ts",
      "routes/api/_error.ts",
      "routes/api/users/[id]/GET.ts",
      "routes/api/users/[id]/PUT.ts",
    ]),
    { prefix: "routes/" },
  );
  expect(root.path).toBe("");
  expect(root.parent).toBeUndefined();
  expect(pathTreeFromFolder(root)).toEqual({
    childrenList: [
      "GET.ts",
      {
        childrenList: [
          {
            childrenList: [
              {
                childrenList: [
                  "api/users/[id]/GET.ts",
                  "api/users/[id]/PUT.ts",
                ],
                handlerMap: {},
                path: "api/users/[id]",
              },
            ],
            handlerMap: {},
            path: "api/users",
          },
        ],
        handlerMap: { _error: "api/_error.ts" },
        path: "api",
      },
      { childrenList: ["metrics/GET.ts"], handlerMap: {}, path: "metrics" },
    ],
    handlerMap: { _middleware: "_middleware.ts" },
    path: "",
  });
  const api = root.childrenList[1] as RouteFolder;
  expect(api.parent).toBe(root);
  expect(api.handlerMap._error!.parent).toBe(api);
});

test("compiles each name into a regular expression that tests a decoded segment", () => {
  const root = createRouteTree(
    entryListFromPathList([
      "about/GET.ts",
      "tags/%5Bspecial%5D/GET.ts",
      "posts/[slug]_preview.html/GET.ts",
      "users/[id]/GET.ts",
      "{[locale]}/GET.ts",
      "files/[...path]/GET.ts",
      "dates/[year]-[month]/GET.ts",
    ]),
  );
  const matchList = nodeListFromFolder(root).map(({ match, path }) => [
    path,
    match,
  ]);
  expect(matchList).toEqual([
    ["about", /^about$/su],
    ["about/GET.ts", /^GET$/su],
    ["dates", /^dates$/su],
    ["dates/[year]-[month]", /^(?<year>.+)-(?<month>.+)$/su],
    ["dates/[year]-[month]/GET.ts", /^GET$/su],
    ["files", /^files$/su],
    ["files/[...path]", /^(?<path>.+)$/su],
    ["files/[...path]/GET.ts", /^GET$/su],
    ["posts", /^posts$/su],
    ["posts/[slug]_preview.html", /^(?<slug>.+)_preview\.html$/su],
    ["posts/[slug]_preview.html/GET.ts", /^GET$/su],
    ["tags", /^tags$/su],
    ["tags/%5Bspecial%5D", /^\[special\]$/su],
    ["tags/%5Bspecial%5D/GET.ts", /^GET$/su],
    ["users", /^users$/su],
    ["users/[id]", /^(?<id>.+)$/su],
    ["users/[id]/GET.ts", /^GET$/su],
    ["{[locale]}", /^(?<locale>.+)$/su],
    ["{[locale]}/GET.ts", /^GET$/su],
  ]);
  const matchMap = new Map(
    nodeListFromFolder(root).map(({ match, path }) => [path, match]),
  );
  expect(matchMap.get("tags/%5Bspecial%5D")!.test("[special]")).toBe(true);
  expect(matchMap.get("users/[id]")!.test("")).toBe(false);
  expect(matchMap.get("users/[id]")!.test("line\nbreak")).toBe(true);
});

test("sorts the children of a folder by precedence", () => {
  const root = createRouteTree(
    entryListFromPathList([
      "{[...rest]}/GET.ts",
      "[...path]/GET.ts",
      "{[locale]}/GET.ts",
      "[id]/GET.ts",
      "{[slug]_preview.html}/GET.ts",
      "[name].html/GET.ts",
      "[slug]_preview.html/GET.ts",
      "{admin}/GET.ts",
      "about/GET.ts",
      "GET.ts",
    ]),
  );
  expect(root.childrenList.map(({ path }) => path)).toEqual([
    "GET.ts",
    "about",
    "{admin}",
    "[slug]_preview.html",
    "[name].html",
    "{[slug]_preview.html}",
    "[id]",
    "{[locale]}",
    "[...path]",
    "{[...rest]}",
  ]);
});

test("puts files before folders of the same name", () => {
  const root = createRouteTree(
    entryListFromPathList([
      "pages/users/[id]/posts.tsx",
      "pages/users/[id].tsx",
    ]),
    { prefix: "pages/" },
  );
  const users = root.childrenList[0] as RouteFolder;
  expect(users.childrenList.map(({ path }) => path)).toEqual([
    "users/[id].tsx",
    "users/[id]",
  ]);
});

test("merges the folders of groups", () => {
  const root = createRouteTree(
    entryListFromPathList([
      "(public)/posts/GET.ts",
      "(signed-in)/posts/POST.ts",
      "(signed-in)/_middleware.ts",
      "(signed-in)/(admin)/posts/DELETE.ts",
    ]),
  );
  expect(pathTreeFromFolder(root)).toEqual({
    childrenList: [
      {
        childrenList: ["posts/DELETE.ts", "posts/GET.ts", "posts/POST.ts"],
        handlerMap: {},
        path: "posts",
      },
    ],
    handlerMap: { _middleware: "_middleware.ts" },
    path: "",
  });
});

test("keeps the modules of the entries", () => {
  const entry: RouteEntry = {
    module: () => Promise.resolve({}),
    path: "api/GET.ts",
  };
  const root = createRouteTree([entry]);
  const api = root.childrenList[0] as RouteFolder;
  expect((api.childrenList[0] as RouteFile).module).toBe(entry.module);
});

test.each([
  {
    message:
      '"(public)/posts/GET.ts" and "(signed-in)/posts/GET.ts" have the same path "posts/GET"',
    pathList: ["(public)/posts/GET.ts", "(signed-in)/posts/GET.ts"],
    title: "files of groups with the same path",
  },
  {
    message: '"GET.ts" and "GET.js" have the same path "GET"',
    pathList: ["GET.ts", "GET.js"],
    title: "files with the same path but another extension",
  },
  {
    message:
      '"_middleware.ts" and "(group)/_middleware.ts" have the same path "_middleware"',
    pathList: ["_middleware.ts", "(group)/_middleware.ts"],
    title: "special files of a group and of its parent",
  },
  {
    message:
      '"[id]" and "[slug]" have the same pattern in "users/[id]/GET.ts" and "users/[slug]/POST.ts"',
    pathList: ["users/[id]/GET.ts", "users/[slug]/POST.ts"],
    title: "names with the same pattern but other parameter names",
  },
  {
    message:
      '"%5Bx%5D" and "%5bx%5d" have the same pattern in "%5Bx%5D/GET.ts" and "%5bx%5d/GET.ts"',
    pathList: ["%5Bx%5D/GET.ts", "%5bx%5d/GET.ts"],
    title: "texts with the same decoded text",
  },
  {
    message: 'The parameter "id" is used twice along "[id]/posts/[id]/GET.ts"',
    pathList: ["[id]/posts/[id]/GET.ts"],
    title: "a parameter used twice along a path",
  },
  {
    message: 'The parameter "a" is used twice along "[a]-[a]/GET.ts"',
    pathList: ["[a]-[a]/GET.ts"],
    title: "a parameter used twice in a name",
  },
  {
    message:
      'The parameter name "post-id" in "[post-id]/GET.ts" is not a JavaScript identifier',
    pathList: ["[post-id]/GET.ts"],
    title: "a parameter name that is not a JavaScript identifier",
  },
  {
    message:
      'The parameter name "__proto__" in "[__proto__]/GET.ts" is not allowed',
    pathList: ["[__proto__]/GET.ts"],
    title: "the __proto__ parameter name",
  },
  {
    message:
      'The catch-all folder "[...path]" has a subfolder in "[...path]/x/GET.ts"',
    pathList: ["[...path]/x/GET.ts"],
    title: "a catch-all folder with a subfolder",
  },
  {
    message: 'The group "(x)" names a file in "(x).ts"',
    pathList: ["(x).ts"],
    title: "a group that names a file",
  },
  {
    message: 'Invalid percent-encoding in "100%" of "100%/GET.ts"',
    pathList: ["100%/GET.ts"],
    title: "invalid percent-encoding",
  },
  {
    message: 'Empty name in "a//GET.ts"',
    pathList: ["a//GET.ts"],
    title: "an empty name",
  },
])("throws for $title", ({ message, pathList }) => {
  expect(() => createRouteTree(entryListFromPathList(pathList))).toThrow(
    message,
  );
});

test.each([
  "[id",
  "id]",
  "[[id]]",
  "[a][b]",
  "x[...path]",
  "[...path]x",
  "a{b}",
  "{a",
  "{}",
  "{(a)}",
  "{{a}}",
  "(a",
  "()",
  "(a)b",
  "(a(b))",
])("throws for a bracket, brace or parenthesis out of place in %s", (name) => {
  expect(() =>
    createRouteTree(entryListFromPathList([`${name}/GET.ts`])),
  ).toThrow(
    `A bracket, brace or parenthesis is out of place in "${name}" of "${name}/GET.ts"`,
  );
});

test("throws for a path that does not start with the prefix", () => {
  expect(() =>
    createRouteTree(entryListFromPathList(["api/GET.ts"]), {
      prefix: "routes/",
    }),
  ).toThrow('The path "api/GET.ts" does not start with "routes/"');
});

function entryListFromPathList(pathList: readonly string[]): RouteEntry[] {
  return pathList.map((path) => ({ module: () => Promise.resolve({}), path }));
}

type PathTree = {
  childrenList: (PathTree | string)[];
  handlerMap: Record<string, string>;
  path: string;
};

function pathTreeFromFolder(folder: RouteFolder): PathTree {
  return {
    childrenList: folder.childrenList.map((child) =>
      "childrenList" in child ? pathTreeFromFolder(child) : child.path,
    ),
    handlerMap: Object.fromEntries(
      Object.entries(folder.handlerMap).map(([name, file]) => [
        name,
        file.path,
      ]),
    ),
    path: folder.path,
  };
}

function nodeListFromFolder(folder: RouteFolder): (RouteFile | RouteFolder)[] {
  return folder.childrenList.flatMap((child) =>
    "childrenList" in child ? [child, ...nodeListFromFolder(child)] : [child],
  );
}
