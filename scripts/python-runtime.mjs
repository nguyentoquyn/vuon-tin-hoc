import { createReadStream, readFileSync } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const files = new Map([
  ["pyodide.mjs", "text/javascript; charset=utf-8"],
  ["pyodide.asm.mjs", "text/javascript; charset=utf-8"],
  ["pyodide.asm.wasm", "application/wasm"],
  ["python_stdlib.zip", "application/zip"],
  ["pyodide-lock.json", "application/json; charset=utf-8"],
]);
const packageDir = new URL("../node_modules/pyodide/", import.meta.url);
const version = JSON.parse(readFileSync(new URL("package.json", packageDir), "utf8")).version;
export const runtimePaths = Array.from(files.keys(), name => `/python-runtime/${version}/${name}`);

// Keep the Python runtime local and load it only when a learner starts a trace.
export default function pythonRuntime() {
  return {
    name: "vuon-tin-python-runtime",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(`/python-runtime/${version}`, (request, response, next) => {
          const name = new URL(request.url, "http://localhost").pathname.slice(1);
          const contentType = files.get(name);
          if (!contentType) return next();
          response.setHeader("Content-Type", contentType);
          response.setHeader("Cache-Control", "public, max-age=3600");
          createReadStream(fileURLToPath(new URL(name, packageDir))).pipe(response);
        });
      },
      "astro:build:done": async ({ dir }) => {
        const destination = new URL(`python-runtime/${version}/`, dir);
        await mkdir(destination, { recursive: true });
        await Promise.all([...files.keys()].map((name) => copyFile(new URL(name, packageDir), new URL(name, destination))));
      },
    },
  };
}
