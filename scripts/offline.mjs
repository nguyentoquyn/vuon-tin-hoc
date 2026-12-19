import { createHash } from "node:crypto";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { buildPacks } from "./build-packs.mjs";

export default function offline() {
  return {
    name: "vuon-tin-offline",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const assets = (await readdir(new URL("_astro/", dir)))
          .map((name) => "/_astro/" + name)
          .sort();
        const shell = [
          "/",
          "/tot-nghiep/",
          "/tim-nhanh.json",
          "/chuong-trinh/", "/chuong-trinh/sgk/", "/chuong-trinh/sgk.json",
          "/ngoai-tuyen/",
          "/goc-hoc-tap/",
          "/ho-so/",
          "/tiet-hoc/",
          "/giao-vien/",
          "/dong-hanh/",
          "/danh-gia/",
          "/ban-do/",
          "/web-studio/",
          "/sql-studio/",
          "/logic-studio/",
          "/data-studio/",
          "/phan-vi-du/",
          "/mo-phong/phong-thi-nghiem/",
          "/manifest.webmanifest",
          "/offline-packs.json",
          "/game/art/bip-dau.webp",
          ...(await readdir(new URL("pwa/", dir)))
            .map((name) => "/pwa/" + name)
            .sort(),
        ];
        const read = (path) =>
          readFile(
            new URL(
              path.slice(1) + (path.endsWith("/") ? "index.html" : ""),
              dir,
            ),
          );
        await buildPacks(dir, assets, read);
        const hash = createHash("sha256").update(JSON.stringify(assets));

        // Discover direct dependencies of the start page, shelf and reader.
        // Dynamic Python and simulation modules are cached only as used.
        async function dependencies(paths) {
          const found = new Set();
          // Available on day one offline, loaded by the page only after review.
          if (paths.includes("/")) {
            for (const file of assets) if (/\/(recallFollowup|renderWeeklyPlan|renderWeeklyReport|weekly-report|teachBack)[.-].*\.(js|css)$/.test(file)) found.add(file);
          }
          for (const path of paths) {
            const html = (await read(path)).toString();
            for (const file of assets) {
              if (html.includes(file) && !file.endsWith(".map"))
                found.add(file);
            }
          }
          for (const file of found) {
            if (!file.endsWith(".js")) continue;
            const code = (await read(file)).toString();
            for (const [, name] of code.matchAll(
              /(?:from\s*|import\s*)["']\.\/([\w.-]+\.js)["']/g,
            )) {
              if (assets.includes("/_astro/" + name))
                found.add("/_astro/" + name);
            }
          }
          return [...found];
        }
        shell.push(...(await dependencies(shell.filter(path => path.endsWith("/")))));
        shell.push(
          ...assets.filter(file=>/\/(sqlStudio\.worker|sql-wasm-browser)[.-]/.test(file)),
          ...assets.filter((file) =>
            /-(latin|vietnamese)-wght-normal\..*woff2$/.test(file),
          ),
        );
        const reader = await dependencies([
          "/bai-hoc/tim-kiem/",
          "/cheatsheet/tim-kiem/",
        ]);
        const integrity = {};
        for (const path of new Set(shell)) {
          integrity[path] = "sha256-" + createHash("sha256").update(await read(path)).digest("base64");
        }
        hash.update(JSON.stringify(integrity));
        const config = {
          integrity,
          webFrame:await readFile(new URL("../src/lib/webFrame.html",import.meta.url),"utf8"),
          version: hash.digest("hex").slice(0, 16),
          shell: Object.keys(integrity),
          reader,
          assets,
        };
        const worker = (
          await Promise.all(
            ["pack-worker.js", "site-worker.js"].map((file) =>
              readFile(new URL(file, import.meta.url), "utf8"),
            ),
          )
        ).join("\n");
        await writeFile(
          new URL("sw.js", dir),
          "const manifest = " + JSON.stringify(config) + ";\n" + worker,
        );
      },
    },
  };
}
