import { stat } from "node:fs/promises";
import { runtimePaths } from "./python-runtime.mjs";

// The trace worker and its JS imports are versioned by Astro. Pyodide itself
// resolves the runtime by absolute path using its own package version.
export async function pythonPack(dir) {
  await Promise.all(runtimePaths.map(async path => {
    const file = await stat(new URL(path.slice(1), dir));
    if (!file.isFile() || !file.size) throw Error("Tệp Python không hợp lệ: " + path);
  }));
  return [...runtimePaths];
}
