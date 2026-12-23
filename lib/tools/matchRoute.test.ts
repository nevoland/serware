import { expect, test } from "vitest";

import type { RouteEntry, RouteMatch } from "../types.ts";
import { createRouteTree } from "./createRouteTree.ts";
import { matchRoute } from "./matchRoute.ts";

const referenceRoot = createRouteTree(
  entryListFromPathList([
    "routes/GET.ts",
    "routes/_middleware.ts",
    "routes/_error.ts",
    "routes/_404.ts",
    "routes/health/GET.ts",
    "routes/(internal)/metrics/GET.ts",
    "routes/api/_middleware.ts",
    "routes/api/_error.ts",
    "routes/api/users/GET.ts",
    "routes/api/users/POST.ts",
    "routes/api/users/[id]/GET.ts",
    "routes/api/users/[id]/PUT.ts",
    "routes/api/users/[id]/posts/[postId]/GET.ts",
    "routes/files/{[version]}/{[...path]}/GET.ts",
    "routes/posts/[slug]_preview.html/GET.ts",
    "routes/tags/%5Bspecial%5D/GET.ts",
    "routes/{[locale]}/_error.ts",
    "routes/{[locale]}/about/GET.ts",
  ]),
  { prefix: "routes/" },
);

test.each([
  {
    method: "GET",
    path: "/",
    result: { file: "GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "GET",
    path: "/health",
    result: { file: "health/GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "GET",
    path: "/metrics",
    result: { file: "metrics/GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "POST",
    path: "/api/users",
    result: { file: "api/users/POST.ts", paramMap: {}, status: 200 },
  },
  {
    method: "GET",
    path: "/api/users/John%20Doe",
    result: {
      file: "api/users/[id]/GET.ts",
      paramMap: { id: "John Doe" },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/api/users/42/posts/7",
    result: {
      file: "api/users/[id]/posts/[postId]/GET.ts",
      paramMap: { id: "42", postId: "7" },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/files",
    result: {
      file: "files/{[version]}/{[...path]}/GET.ts",
      paramMap: { path: [] },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/files/v1/a/b",
    result: {
      file: "files/{[version]}/{[...path]}/GET.ts",
      paramMap: { path: ["a", "b"], version: "v1" },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/about",
    result: { file: "{[locale]}/about/GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "GET",
    path: "/fr/about",
    result: {
      file: "{[locale]}/about/GET.ts",
      paramMap: { locale: "fr" },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/posts/hello_preview.html",
    result: {
      file: "posts/[slug]_preview.html/GET.ts",
      paramMap: { slug: "hello" },
      status: 200,
    },
  },
  {
    method: "GET",
    path: "/tags/[special]",
    result: { file: "tags/%5Bspecial%5D/GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "GET",
    path: "/tags/%5Bspecial%5D",
    result: { file: "tags/%5Bspecial%5D/GET.ts", paramMap: {}, status: 200 },
  },
  {
    method: "DELETE",
    path: "/api/users/42",
    result: {
      folderList: ["api/users/[id]"],
      paramMap: { id: "42" },
      status: 405,
    },
  },
  {
    method: "GET",
    path: "/api/nope",
    result: { folderList: ["api", "{[locale]}"], paramMap: {}, status: 404 },
  },
  {
    method: "GET",
    path: "/fr/nope",
    result: {
      folderList: ["{[locale]}"],
      paramMap: { locale: "fr" },
      status: 404,
    },
  },
  {
    method: "GET",
    path: "/about/nope",
    result: { folderList: ["{[locale]}/about"], paramMap: {}, status: 404 },
  },
  {
    method: "GET",
    path: "/api/users/42/nope",
    result: {
      folderList: ["api/users/[id]"],
      paramMap: { id: "42" },
      status: 404,
    },
  },
  {
    method: "GET",
    path: "/api/users/42/posts",
    result: {
      folderList: ["api/users/[id]/posts"],
      paramMap: { id: "42" },
      status: 404,
    },
  },
])(
  "matches $method $path in the reference tree",
  ({ method, path, result }) => {
    expect(resultFromMatch(matchRoute(referenceRoot, path, method))).toEqual(
      result,
    );
  },
);

test.each([
  {
    method: "GET",
    path: "/about",
    pathList: ["about/POST.ts", "{[locale]}/about/GET.ts"],
    result: { file: "{[locale]}/about/GET.ts", paramMap: {}, status: 200 },
    title: "a folder with an absent optional name that makes one route",
  },
  {
    method: "POST",
    path: "/fr/about",
    pathList: ["about/POST.ts", "{[locale]}/about/GET.ts"],
    result: {
      folderList: ["{[locale]}/about"],
      paramMap: { locale: "fr" },
      status: 405,
    },
    title: "a folder with a present optional name that makes its own route",
  },
  {
    method: "DELETE",
    path: "/about",
    pathList: ["about/POST.ts", "{[locale]}/about/GET.ts"],
    result: {
      folderList: ["about", "{[locale]}/about"],
      paramMap: {},
      status: 405,
    },
    title: "all the folders of a route that lacks the method",
  },
  {
    method: "GET",
    path: "/about",
    pathList: ["about/GET.ts", "{[locale]}/about/GET.ts"],
    result: { file: "about/GET.ts", paramMap: {}, status: 200 },
    title: "the first folder of a route that has the method",
  },
  {
    method: "GET",
    path: "/fr/about",
    pathList: ["about/GET.ts", "{[locale]}/about/GET.ts"],
    result: {
      file: "{[locale]}/about/GET.ts",
      paramMap: { locale: "fr" },
      status: 200,
    },
    title: "the folder of a present optional name",
  },
  {
    method: "DELETE",
    path: "/posts",
    pathList: ["(public)/posts/GET.ts", "(signed-in)/posts/POST.ts"],
    result: { folderList: ["posts"], paramMap: {}, status: 405 },
    title: "the folder of the files of groups",
  },
  {
    method: "DELETE",
    path: "/api/users/me",
    pathList: ["api/users/me/GET.ts", "api/users/[id]/DELETE.ts"],
    result: { folderList: ["api/users/me"], paramMap: {}, status: 405 },
    title: "the route that owns the path, whatever the other routes",
  },
  {
    method: "GET",
    path: "/about",
    pathList: ["[page]/POST.ts", "{[locale]}/about/GET.ts"],
    result: {
      folderList: ["[page]"],
      paramMap: { page: "about" },
      status: 405,
    },
    title: "the first route, ranked by the names that it matches",
  },
  {
    method: "GET",
    path: "/about",
    pathList: ["[page]/GET.ts", "{[locale]}/about/GET.ts"],
    result: { file: "[page]/GET.ts", paramMap: { page: "about" }, status: 200 },
    title: "an optional name at its own rank",
  },
  {
    method: "POST",
    path: "/fr/x",
    pathList: ["[lang]/x/GET.ts", "{[locale]}/x/POST.ts"],
    result: {
      file: "{[locale]}/x/POST.ts",
      paramMap: { locale: "fr" },
      status: 200,
    },
    title:
      "folders that make one route whatever their braces and parameter names",
  },
  {
    method: "POST",
    path: "/x",
    pathList: ["x/GET.ts", "x/{[y]}/POST.ts"],
    result: { file: "x/{[y]}/POST.ts", paramMap: {}, status: 200 },
    title: "a subfolder with an absent optional name that makes one route",
  },
  {
    method: "GET",
    path: "/users/me/posts",
    pathList: ["users/me/GET.ts", "users/[id]/posts/GET.ts"],
    result: {
      file: "users/[id]/posts/GET.ts",
      paramMap: { id: "me" },
      status: 200,
    },
    title: "a step back when a branch ends before the path",
  },
  {
    method: "GET",
    path: "/a/b",
    pathList: ["[...path]/GET.ts"],
    result: {
      file: "[...path]/GET.ts",
      paramMap: { path: ["a", "b"] },
      status: 200,
    },
    title: "a catch-all folder",
  },
  {
    method: "GET",
    path: "/",
    pathList: ["[...path]/GET.ts"],
    result: { folderList: [""], paramMap: {}, status: 404 },
    title: "nothing for a catch-all folder without segment",
  },
  {
    method: "GET",
    path: "/",
    pathList: ["{admin}/GET.ts"],
    result: { file: "{admin}/GET.ts", paramMap: {}, status: 200 },
    title: "an absent optional text",
  },
  {
    method: "GET",
    path: "/2026-12",
    pathList: ["[year]-[month]/GET.ts"],
    result: {
      file: "[year]-[month]/GET.ts",
      paramMap: { month: "12", year: "2026" },
      status: 200,
    },
    title: "several parameters in a name",
  },
])("matches $title", ({ method, path, pathList, result }) => {
  const root = createRouteTree(entryListFromPathList(pathList));
  expect(resultFromMatch(matchRoute(root, path, method))).toEqual(result);
});

test("ignores one trailing slash and keeps encoded slashes in their segment", () => {
  expect(
    resultFromMatch(matchRoute(referenceRoot, "/api/users/", "GET")),
  ).toEqual({ file: "api/users/GET.ts", paramMap: {}, status: 200 });
  expect(
    resultFromMatch(matchRoute(referenceRoot, "/api/users/42/", "GET")),
  ).toEqual({
    file: "api/users/[id]/GET.ts",
    paramMap: { id: "42" },
    status: 200,
  });
  expect(
    resultFromMatch(matchRoute(referenceRoot, "/api/users/a%2Fb", "GET")),
  ).toEqual({
    file: "api/users/[id]/GET.ts",
    paramMap: { id: "a/b" },
    status: 200,
  });
  expect(
    resultFromMatch(matchRoute(referenceRoot, "/api//users", "GET")),
  ).toEqual({ folderList: ["api", "{[locale]}"], paramMap: {}, status: 404 });
});

test("matches a path without its leading slash, as under another router", () => {
  expect(resultFromMatch(matchRoute(referenceRoot, "health", "GET"))).toEqual({
    file: "health/GET.ts",
    paramMap: {},
    status: 200,
  });
  expect(resultFromMatch(matchRoute(referenceRoot, "", "GET"))).toEqual({
    file: "GET.ts",
    paramMap: {},
    status: 200,
  });
});

test("answers 400 to a segment that is not valid percent-encoding", () => {
  expect(
    resultFromMatch(matchRoute(referenceRoot, "/api/users/%E0%A4%A", "GET")),
  ).toEqual({ folderList: [""], paramMap: {}, status: 400 });
});

test.each([
  {
    path: "/about",
    result: { file: "about.tsx", paramMap: {}, status: 200 },
  },
  {
    path: "/users/42",
    result: { file: "users/[id].tsx", paramMap: { id: "42" }, status: 200 },
  },
  {
    path: "/users/42/posts",
    result: {
      file: "users/[id]/posts.tsx",
      paramMap: { id: "42" },
      status: 200,
    },
  },
  {
    path: "/docs/guide",
    result: {
      file: "docs/[...slug].tsx",
      paramMap: { slug: ["guide"] },
      status: 200,
    },
  },
  {
    path: "/docs/guide/intro",
    result: { file: "docs/guide/intro.tsx", paramMap: {}, status: 200 },
  },
  {
    path: "/docs/guide/setup",
    result: {
      file: "docs/[...slug].tsx",
      paramMap: { slug: ["guide", "setup"] },
      status: 200,
    },
  },
  {
    path: "/hello_preview.html",
    result: {
      file: "[slug]_preview.html.tsx",
      paramMap: { slug: "hello" },
      status: 200,
    },
  },
  {
    path: "/archive",
    result: {
      file: "archive/{[...slug]}.tsx",
      paramMap: { slug: [] },
      status: 200,
    },
  },
  {
    path: "/archive/2026/12",
    result: {
      file: "archive/{[...slug]}.tsx",
      paramMap: { slug: ["2026", "12"] },
      status: 200,
    },
  },
  {
    path: "/",
    result: { folderList: [""], paramMap: {}, status: 404 },
  },
  {
    path: "/users",
    result: { folderList: ["users"], paramMap: {}, status: 404 },
  },
])("matches the page of $path without a method", ({ path, result }) => {
  const root = createRouteTree(
    entryListFromPathList([
      "pages/about.tsx",
      "pages/users/[id].tsx",
      "pages/users/[id]/posts.tsx",
      "pages/docs/[...slug].tsx",
      "pages/docs/guide/intro.tsx",
      "pages/[slug]_preview.html.tsx",
      "pages/archive/{[...slug]}.tsx",
    ]),
    { prefix: "pages/" },
  );
  expect(resultFromMatch(matchRoute(root, path))).toEqual(result);
});

function entryListFromPathList(pathList: readonly string[]): RouteEntry[] {
  return pathList.map((path) => ({ module: () => Promise.resolve({}), path }));
}

function resultFromMatch(match: RouteMatch) {
  return match.status === 200
    ? { file: match.file.path, paramMap: match.paramMap, status: match.status }
    : {
        folderList: match.folderList.map(({ path }) => path),
        paramMap: match.paramMap,
        status: match.status,
      };
}
