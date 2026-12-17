function publicFile(response) {
  return response?.status === 200 && !response.redirected &&
    !/\b(?:private|no-store)\b/i.test(response.headers.get("cache-control") || "") &&
    !/(?:^|,)\s*(?:cookie|authorization|\*)\s*(?:,|$)/i.test(response.headers.get("vary") || "");
}

// File bytes are shared across all packs. The two indexes (published and
// pending) are independent so an interrupted update never replaces a working copy.
const registryName = "vt-pack-index-v1";
const pendingName = "vt-pack-pending-v2";
const poolName = "vt-pack-files-v2";
const marker = (id) => "/packs/" + id + ".json";
const fileKey = (hash) => "/_vt/file/" + encodeURIComponent(hash);
const keyHash = (key) =>
  decodeURIComponent(new URL(key.url).pathname.split("/").pop());
let registryPromise, sizesPromise, transfer;

async function readIndex(name) {
  const cache = await caches.open(name);
  const index = new Map();
  for (const key of await cache.keys()) {
    const response = await cache.match(key);
    if (!response) continue;
    const entry = await response.json();
    // Pre-v2 packs remain readable until the user replaces or removes them.
    if (entry.name && !(await caches.has(entry.name))) await cache.delete(key);
    else index.set(entry.id, entry);
  }
  return index;
}
function registry() {
  return (registryPromise ??= Promise.all([
    readIndex(registryName),
    readIndex(pendingName),
  ])
    .then(([installed, pending]) => ({ installed, pending }))
    .catch((error) => {
      registryPromise = null;
      throw error;
    }));
}
async function setRecord(name, id, entry) {
  const { installed, pending } = await registry();
  const index = name === registryName ? installed : pending;
  const cache = await caches.open(name);
  if (entry) await cache.put(marker(id), Response.json(entry));
  else await cache.delete(marker(id));
  index.delete(id);
  if (entry) index.set(id, entry);
}
async function fromPack(path) {
  const { installed } = await registry();
  for (const record of [...installed.values()].reverse()) {
    const hash = record.files[path];
    if (!hash) continue;
    const response = record.name
      ? await match(record.name, path)
      : await match(poolName, fileKey(hash));
    if (response) return response;
  }
}
async function collectFiles() {
  const { installed, pending } = await registry();
  const retained = new Set();
  for (const record of [...installed.values(), ...pending.values()]) {
    if (!record.name)
      for (const hash of Object.values(record.files)) retained.add(hash);
  }
  const pool = await caches.open(poolName);
  for (const key of await pool.keys())
    if (!retained.has(keyHash(key))) await pool.delete(key);
}
async function metadata() {
  return (await match(SHELL, "/offline-packs.json")).json();
}
// Only the management screen needs the full size table. Small "installed"
// badges on other pages never trigger this network request.
async function loadSizes() {
  const path = "/pack-sizes.json";
  const cached = await match(SHELL, path);
  if (cached) return cached.json();
  const meta = await metadata();
  const response = await fetch(path, {
    integrity: meta.sizesIntegrity,
    signal: AbortSignal.timeout(8000),
  });
  if (!publicFile(response)) throw Error();
  await (await caches.open(SHELL)).put(path, response.clone());
  return response.json();
}
async function packStatus(brief = false) {
  const records = await registry();
  const installed = Object.fromEntries(
    [...records.installed].map(([id, item]) => [id, item.version]),
  );
  if (brief) return { installed };
  const partial = {}, missing = {},
    remaining = {};
  const pool = await caches.open(poolName);
  const present = new Set((await pool.keys()).map(keyHash));
  const sizes = new Map();
  let legacyBytes = 0,
    logical = 0;
  const summary = await (sizesPromise ??= loadSizes().catch(() => {
    sizesPromise = null;
    return null;
  }));
  const legacyHashes = new Set();
  if (summary) for (const [hash, size] of summary.files) sizes.set(hash, size);
  for (const record of [
    ...records.installed.values(),
    ...records.pending.values(),
  ]) {
    if (record.name) {
      for (const hash of Object.values(record.files)) {
        legacyBytes += sizes.get(hash) || 0;
        legacyHashes.add(hash);
      }
      continue;
    }
    let done = 0, doneFiles = 0;
    const totalFiles = Object.keys(record.files).length;
    for (const [url, hash] of Object.entries(record.files)) {
      sizes.set(hash, record.sizes[url]);
      if (present.has(hash)) {done += record.sizes[url]; doneFiles++;}
    }
    logical += done;
    if (records.pending.get(record.id) === record)
      partial[record.id] = { done, total: record.total, doneFiles, totalFiles };
    else if (doneFiles < totalFiles) {
      missing[record.id] = totalFiles - doneFiles;
      delete installed[record.id];
    }
  }
  if (summary) {
    for (const [id, indices] of Object.entries(summary.packs)) {
      remaining[id] = indices.reduce((sum, i) => {
        const [hash, size] = summary.files[i];
        return sum + (present.has(hash) || legacyHashes.has(hash) ? 0 : size);
      }, 0);
    }
  }
  let bytes = 0;
  for (const hash of present) bytes += sizes.get(hash) || 0;
  return {
    installed,
    partial, missing,
    remaining,
    usage: bytes + legacyBytes,
    savedBytes: Math.max(0, logical - bytes),
    active: transfer?.id || "",
  };
}
async function requestFile(path, integrity, signal) {
  for (let attempt = 0; ; attempt++) {
    signal.throwIfAborted();
    try {
      const response = await fetch(path, {
        integrity,
        cache: "no-cache",
        signal: AbortSignal.any([signal, AbortSignal.timeout(90000)]),
      });
      if (!publicFile(response)) throw Error();
      return response;
    } catch (error) {
      if (signal.aborted || attempt === 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
  }
}
async function downloadPack(id, controller, port) {
  const { signal } = controller;
  const info = (await metadata()).packs[id];
  const { installed, pending } = await registry();
  const previous = installed.get(id);
  let draft = pending.get(id);
  if (!draft || draft.version !== info.version) {
    const list = await (
      await requestFile(marker(id), info.integrity, signal)
    ).json();
    const files = {},
      sizes = {};
    for (const { url, hash, size } of list) {
      files[url] = hash;
      sizes[url] = size;
    }
    draft = { id, version: info.version, files, sizes, total: info.bytes };
    await setRecord(pendingName, id, draft);
  }
  // The durable cache itself is the checkpoint: no per-file JSON rewrites.
  const pool = await caches.open(poolName);
  const present = new Set((await pool.keys()).map(keyHash));
  const missing = new Map();
  const totalFiles = Object.keys(draft.files).length;
  let progress = 0, doneFiles = 0,
    last = 0;
  for (const [url, hash] of Object.entries(draft.files)) {
    const size = draft.sizes[url];
    if (present.has(hash)) {progress += size; doneFiles++;}
    else if (missing.has(hash)) {missing.get(hash).size += size; missing.get(hash).count++;}
    else missing.set(hash, { url, hash, size, count: 1 });
  }
  const report = () => port.postMessage({ progress, total: draft.total, doneFiles, totalFiles });
  report();
  const queue = [...missing.values()];
  async function work() {
    while (queue.length) {
      signal.throwIfAborted();
      const { url, hash, size, count } = queue.pop();
      let response;
      for (const old of installed.values()) {
        if (old.name && old.files[url] === hash)
          response = await match(old.name, url);
        if (response) break;
      }
      response ??= await requestFile(url, hash, signal);
      signal.throwIfAborted();
      await pool.put(fileKey(hash), response);
      doneFiles += count;
      progress += size;
      if (Date.now() - last > 120 || progress === draft.total) {
        last = Date.now();
        report();
      }
    }
  }
  let failure;
  await Promise.all(
    Array.from({ length: 4 }, () =>
      work().catch((error) => {
        failure ??= error;
        controller.abort(error);
      }),
    ),
  );
  if (failure) throw failure;
  signal.throwIfAborted();
  // Do not switch the published index if storage was reclaimed during transfer.
  const verified = new Set((await pool.keys()).map(keyHash));
  if (progress !== draft.total || doneFiles !== totalFiles ||
      Object.values(draft.files).some(hash => !verified.has(hash))) throw Error();
  signal.throwIfAborted();
  await setRecord(registryName, id, draft);
  await setRecord(pendingName, id, null);
  if (previous?.name) await caches.delete(previous.name);
  await collectFiles();
}
async function mutate(action, id, port) {
  if (!/^(?:[3-9]|1[012]|sim|python)$/.test(id)) throw Error();
  if (action === "pause" && transfer?.id === id) {
    transfer.controller.abort();
    return;
  }
  if (transfer) return "Đang xử lý một gói khác. Vui lòng chờ.";
  const controller = new AbortController();
  transfer = { id, controller };
  try {
    if (action === "download") await downloadPack(id, controller, port);
    else if (action === "remove" || action === "cancel") {
      const old = (await registry()).installed.get(id);
      await setRecord(pendingName, id, null);
      if (action === "remove") {
        await setRecord(registryName, id, null);
        if (old?.name) await caches.delete(old.name);
      }
      await collectFiles();
    } else if (action !== "pause") throw Error();
  } finally {
    transfer = null;
  }
}
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      const { installed, pending } = await registry();
      for (const [id, draft] of pending) {
        if (installed.get(id)?.version === draft.version)
          await setRecord(pendingName, id, null);
      }
      const legacy = new Set(
        [...installed.values()].map((record) => record.name),
      );
      for (const name of await caches.keys())
        if (name.startsWith("vt-bundle-v1-") && !legacy.has(name))
          await caches.delete(name);
      await collectFiles();
    })(),
  ),
);
self.addEventListener("message", (event) => {
  const { type, action, id } = event.data ?? {};
  if (type === "VT_UPDATE" && !transfer) {
    event.waitUntil(self.skipWaiting());
    return;
  }
  const port = event.ports[0];
  if (type !== "VT_PACK" || !port) return;
  event.waitUntil(
    (async () => {
      let error, errorCode;
      try {
        if (action !== "status") error = await mutate(action, id, port);
      } catch (reason) {
        errorCode = reason?.name === "QuotaExceededError" ? "quota"
          : reason?.name === "AbortError" ? "paused" : "network";
        error =
          reason?.name === "AbortError"
            ? "Đã tạm dừng."
            : reason?.name === "QuotaExceededError"
              ? "Thiếu chỗ trống. Hãy gỡ bớt học liệu rồi tải tiếp."
              : "Chưa tải xong. Kiểm tra mạng rồi chọn tải tiếp.";
      }
      try {
        port.postMessage({
          ok: !error,
          error, errorCode,
          ...(await packStatus(action === "status" && id === undefined)),
        });
      } catch {
        port.postMessage({
          ok: false,
          error: "Không đọc được bộ nhớ ngoại tuyến.",
        });
      }
    })(),
  );
});

