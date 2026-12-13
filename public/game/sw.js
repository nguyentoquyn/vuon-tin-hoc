const BANDS = ["tieu-hoc", "thcs", "thpt"];
const PAGES = new Set(["/game/", "/game/quan-dao/", "/game/arcade/", "/game/choi/"]);
const PREFIX = "vuon-tin-game-offline-v1";
const REGISTRY = PREFIX + "-registry";
const transfers = new Map();

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

function marker(band) {
  return `/game/_offline/${band}`;
}

async function installed(band) {
  const registry = await caches.open(REGISTRY);
  const response = await registry.match(marker(band));
  if (!response) return null;
  const entry = await response.json();
  return await caches.has(entry.name) ? entry : null;
}

async function installedPacks() {
  const entries = await Promise.all(BANDS.map(async (band) => {
    const entry = await installed(band);
    if (!entry) return [band, null];
    const cache = await caches.open(entry.name);
    const keys = new Set((await cache.keys()).map((request) => new URL(request.url).pathname));
    return [band, entry.paths.every((url) => keys.has(url)) ? entry.version : null];
  }));
  return Object.fromEntries(entries);
}

async function download(band) {
  const response = await fetch("/game/offline-index.json", { cache: "no-store", signal: AbortSignal.timeout?.(20_000) });
  if (!response.ok) throw Error("Không đọc được danh mục gói ngoại tuyến.");
  const { version, shell, packs } = await response.json();
  const files = [...shell, packs[band]];
  const previous = await installed(band);
  const name = `${PREFIX}-${band}-${version}-${crypto.randomUUID()}`;
  const cache = await caches.open(name);
  try {
    const results = await Promise.allSettled(files.map(async ({ url, hash }) => {
      const request = new Request(new URL(url, self.location.origin), {
        cache: "reload", integrity: hash, signal: AbortSignal.timeout?.(35_000),
      });
      const response = await fetch(request);
      if (response.status !== 200 || response.redirected ||
        /\b(?:private|no-store)\b/i.test(response.headers.get("cache-control") || "") ||
        /(?:^|,)\s*(?:cookie|authorization|\*)\s*(?:,|$)/i.test(response.headers.get("vary") || ""))
        throw Error(`Thiếu tài nguyên ${url}.`);
      await cache.put(url, response);
    }));
    const failure = results.find(({ status }) => status === "rejected");
    if (failure) throw failure.reason;
    const registry = await caches.open(REGISTRY);
    await registry.put(marker(band), new Response(JSON.stringify({ name, version, savedAt: Date.now(), paths: files.map(({ url }) => url) })));
  } catch (error) {
    await caches.delete(name);
    throw error;
  }
  if (previous) await caches.delete(previous.name).catch(() => {});
  return installedPacks();
}

self.addEventListener("message", (event) => {
  const port = event.ports[0];
  const { type, band } = event.data ?? {};
  if (!port) return;
  if (type === "status") {
    event.waitUntil(installedPacks().then((packs) => port.postMessage({ packs }), () => port.postMessage({ error: true })));
    return;
  }
  if (type !== "download" || !BANDS.includes(band)) return;
  let transfer = transfers.get(band);
  if (!transfer) {
    transfer = download(band).finally(() => transfers.delete(band));
    transfers.set(band, transfer);
  }
  event.waitUntil(transfer.then((packs) => port.postMessage({ packs }), () => port.postMessage({ error: true })));
});

async function fromInstalled(path, band) {
  const entries = (await Promise.all((band ? [band] : BANDS).map(installed)))
    .filter((entry) => entry?.paths.includes(path)).sort((a, b) => b.savedAt - a.savedAt);
  for (const entry of entries) {
    const cache = await caches.open(entry.name);
    const response = await cache.match(path, { ignoreVary: true });
    if (response) return response;
  }
  return undefined;
}

function unavailable() {
  return new Response(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Xưởng Bíp ngoại tuyến</title><main><h1>Chưa mở được Xưởng Bíp</h1><p>Hãy kết nối mạng, mở Game rồi tải một đảo để chơi ngoại tuyến.</p><a href="/game/">Thử lại</a></main></html>`, {
    status: 503, headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  const path = url.pathname;
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      request.headers.has("authorization") || request.headers.has("range") ||
      request.cache === "no-store" ||
      /\bno-store\b/i.test(request.headers.get("cache-control") || "")) return;
  const page = request.mode === "navigate" && PAGES.has(path);
  const band = BANDS.find((candidate) => `/game/goi/${candidate}.json` === path);
  const asset = path.startsWith("/_astro/") || path.startsWith("/game/art/") || path === "/game/manifest.webmanifest";
  if (!page && !band && !asset) return;

  event.respondWith((async () => {
    const backup = () => fromInstalled(path, band).catch(() => undefined);
    if (path.startsWith("/_astro/")) {
      const cached = await backup();
      if (cached) return cached;
    }
    try {
      const response = await fetch(request);
      if (response.status < 500) return response;
      return (await backup()) ?? response;
    } catch {
      return (await backup()) ?? (page ? unavailable() : Response.error());
    }
  })());
});
