/// <reference types="vitest/config" />
import { resolve } from "node:path";

import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { defaultClientConditions, defineConfig } from "vite";
import moduleList from "vite-plugin-module-list";

import formatOptions from "./oxfmt.config.ts";

export default defineConfig(({ mode }) => ({
  base: "/",
  build: {
    emptyOutDir: true,
    outDir: resolve("public"),
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        assetFileNames: "[hash].[ext]",
        chunkFileNames: "[hash].js",
        entryFileNames: "[hash].js",
      },
    },
    sourcemap: true,
  },
  clearScreen: false,
  define: {
    "import.meta.env.SERVER_URL": JSON.stringify(process.env.SERVER_URL ?? ""),
  },
  plugins: [
    moduleList({
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/adapters.ts"),
      rootPath: resolve("lib/adapters"),
    }),
    moduleList({
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/constants.ts"),
      rootPath: resolve("lib/constants"),
    }),
    moduleList({
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/errors.ts"),
      rootPath: resolve("lib/errors"),
    }),
    moduleList({
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/handlers.ts"),
      rootPath: resolve("lib/handlers"),
    }),
    moduleList({
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/responses.ts"),
      rootPath: resolve("lib/responses"),
    }),
    moduleList({
      // Excludes tests and the worker script of `reload`, which exports nothing
      exclude: /(?:\.(?:tests?|spec)\.[^.]+|\/reloadWorker\.ts)$/,
      mode: {
        extension: true,
        language: "ts",
      },
      outputPath: resolve("lib/tools.ts"),
      rootPath: resolve("lib/tools"),
    }),
    moduleList({
      mode: {
        extension: true,
        language: "ts",
        type: true,
      },
      outputPath: resolve("lib/types.ts"),
      rootPath: resolve("lib/types"),
    }),
    moduleList({
      // Formats the list like the rest of the project
      formatOptions,
      mode: {
        dynamic: true,
        extension: true,
        language: "ts",
      },
      outputPath: resolve("src/server/routes.ts"),
      recursive: true,
      rootPath: resolve("src/server/routes"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("src/client/components.ts"),
      rootPath: resolve("src/client/components"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("src/client/tools.ts"),
      rootPath: resolve("src/client/tools"),
    }),
    preact(),
    tailwindcss(),
  ],
  publicDir: resolve("src/public"),
  resolve: {
    conditions: [...defaultClientConditions, mode],
  },
  root: "src/client",
  test: {
    coverage: {
      include: ["{lib,src}/**/*.{js,ts,tsx}"],
      reporter: ["text"],
      thresholds: {
        // Raised by `npm test` whenever coverage improves, toward a goal of 80%
        autoUpdate: true,
        branches: 63.04,
        functions: 62.72,
        lines: 64.33,
        statements: 64.63,
      },
    },
  },
}));
