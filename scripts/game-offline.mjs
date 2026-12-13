import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const origin = "https://game.vuontin.invalid";
const pages = ["/game/", "/game/quan-dao/", "/game/arcade/", "/game/choi/"];
const bands = ["tieu-hoc", "thcs", "thpt"];

export default function gameOffline() {
  return {
    name: "vuon-tin-game-offline",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const assets = new Map();

        async function include(path) {
          if (assets.has(path)) return;
          const name = path.endsWith("/") ? `${path}index.html` : path;
          const bytes = await readFile(fileURLToPath(new URL(name.slice(1), dir)));
          const hash = "sha256-" + createHash("sha256").update(bytes).digest("base64");
          assets.set(path, { url: path, hash, size: bytes.length });
          if (!path.endsWith("/") && !/\.(js|css|webmanifest)$/.test(path)) return;

          // Astro puts hydration entry points in attributes and emits relative URLs in its bundles.
          const text = bytes.toString("utf8");
          const refs = text.matchAll(/["'`(]((?:\.{1,2}\/|\/(?:_astro|game)\/)[a-zA-Z0-9@_./-]+\.(?:js|css|woff2?|png|webp|svg|webmanifest))(?=["'`)])/g);
          for (const [, reference] of refs) {
            const { pathname } = new URL(reference, origin + path);
            if (pathname.startsWith("/_astro/") || pathname.startsWith("/game/")) await include(pathname);
          }
        }

        for (const page of pages) await include(page);
        await include("/game/manifest.webmanifest");
        const shell = [...assets.values()];
        const packs = {};
        for (const band of bands) {
          const url = `/game/goi/${band}.json`;
          await include(url);
          packs[band] = assets.get(url);
        }
        const version = createHash("sha256").update(JSON.stringify({ shell, packs })).digest("hex").slice(0, 20);
        await writeFile(new URL("game/offline-index.json", dir), JSON.stringify({ version, shell, packs }));
      },
    },
  };
}
