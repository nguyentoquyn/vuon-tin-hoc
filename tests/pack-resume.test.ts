import test from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createHash } from "node:crypto";

const code = readFileSync("scripts/pack-worker.js", "utf8");
const hash = (s: string) =>
  "sha256-" + createHash("sha256").update(s).digest("base64");

function environment() {
  const stores = new Map<string, Map<string, Response>>();
  const log: string[] = [];
  const quota = { full: false };
  const server = new Map<string, string>();
  const path = (key: string | Request) =>
    typeof key === "string" ? key : new URL(key.url).pathname;
  const caches = {
    has: async (name: string) => stores.has(name),
    delete: async (name: string) => stores.delete(name),
    keys: async () => [...stores.keys()],
    open: async (name: string) => {
      const store = stores.get(name) ?? new Map<string, Response>();
      stores.set(name, store);
      return {
        keys: async () =>
          [...store.keys()].map(
            (key) => new Request("https://test.invalid" + key),
          ),
        match: async (key: string | Request) => store.get(path(key))?.clone(),
        put: async (key: string, value: Response) => {
          if (quota.full && name === "vt-pack-files-v2") throw new DOMException("Full", "QuotaExceededError");
          store.set(key, value);
        },
        delete: async (key: string | Request) => store.delete(path(key)),
      };
    },
  };
  const match = async (name: string, key: string) =>
    (await caches.open(name)).match(key);
  async function release(groups: Record<string, Record<string, string>>) {
    const packs: Record<string, object> = {};
    const files: [string, number][] = [];
    const indices: Record<string, number[]> = {};
    for (const [id, items] of Object.entries(groups)) {
      indices[id] = [];
      const entries = Object.entries(items).map(([url, body]) => {
        server.set(url, body);
        indices[id].push(files.length);
        files.push([hash(body), body.length]);
        return { url, hash: hash(body), size: body.length };
      });
      const list = JSON.stringify(entries);
      server.set("/packs/" + id + ".json", list);
      packs[id] = {
        version: hash(list),
        integrity: hash(list),
        bytes: entries.reduce((a, e) => a + e.size, 0),
      };
    }
    const shell = await caches.open("test");
    await shell.put("/offline-packs.json", Response.json({ packs }));
    await shell.put(
      "/pack-sizes.json",
      Response.json({ files, packs: indices }),
    );
  }
  function restart() {
    return runInNewContext(code + ";({mutate,fromPack,packStatus})", {
      caches,
      match,
      SHELL: "test",
      self: { addEventListener() {} },
      URL,
      Response,
      AbortController,
      AbortSignal,
      setTimeout: (fn: () => void) => fn(),
      fetch: async (url: string, { integrity }: { integrity: string }) => {
        const body = server.get(url);
        if (!url.startsWith("/packs/")) log.push(url);
        if (!body || hash(body) !== integrity) throw Error("Integrity");
        return new Response(body);
      },
    });
  }
  return { release, restart, server, log, caches, quota };
}
const port = { postMessage() {} };
test("Dùng chung tệp và chỉ gỡ dữ liệu không còn được gói nào sử dụng", async () => {
  const { release, restart, log } = environment();
  await release({
    "3": { "/a": "abc", "/b": "shared" },
    "4": { "/b": "shared", "/c": "xyz" },
  });
  const sw = restart();
  await sw.mutate("download", "3", port);
  await sw.mutate("download", "4", port);
  assert.deepEqual(log.sort(), ["/a", "/b", "/c"]);
  assert.equal((await sw.packStatus()).savedBytes, 6);
  await sw.mutate("remove", "3", port);
  assert.equal((await sw.packStatus()).usage, 9);
  assert.equal(await (await sw.fromPack("/b")).text(), "shared");
  await sw.mutate("remove", "4", port);
  assert.equal((await sw.packStatus()).usage, 0);
});
test("Cập nhật lỗi giữ bản cũ, tải tiếp sau khi khởi động lại chỉ lấy tệp hỏng", async () => {
  const { release, restart, server, log } = environment();
  await release({ "3": { "/a": "old", "/b": "same" } });
  await restart().mutate("download", "3", port);
  await release({ "3": { "/a": "new", "/b": "same", "/c": "more" } });
  server.set("/a", "corrupt");
  let sw = restart();
  await assert.rejects(sw.mutate("download", "3", port));
  assert.equal(await (await sw.fromPack("/a")).text(), "old");
  assert.equal(await sw.fromPack("/c"), undefined);
  server.set("/a", "new");
  sw = restart();
  assert.equal((await sw.packStatus()).partial["3"].done, 8);
  log.length = 0;
  await sw.mutate("download", "3", port);
  assert.deepEqual(log, ["/a"]);
  assert.equal(await (await sw.fromPack("/a")).text(), "new");
  assert.equal((await sw.packStatus()).usage, 11);
});
test("Bỏ tải dở chỉ thu hồi các tệp riêng, giữ dữ liệu dùng chung", async () => {
  const { release, restart, server } = environment();
  await release({
    "3": { "/a": "common" },
    "4": { "/a": "common", "/b": "unique", "/c": "bad" },
  });
  const sw = restart();
  await sw.mutate("download", "3", port);
  server.delete("/c");
  await assert.rejects(sw.mutate("download", "4", port));
  assert.equal((await sw.packStatus()).usage, 12);
  await sw.mutate("cancel", "4", port);
  const result = await restart().packStatus();
  assert.equal(result.usage, 6);
  assert.equal(result.partial["4"], undefined);
  assert.equal(await (await sw.fromPack("/a")).text(), "common");
});

test("Thiếu dung lượng giữ gói cũ, phát hiện mất tệp và chỉ sửa tệp thiếu", async () => {
  const {release, restart, quota, caches, log} = environment();
  await release({"3":{"/a":"old","/b":"same"}});
  await restart().mutate("download","3",port);
  await release({"3":{"/a":"new","/b":"same"}});
  quota.full = true;
  await assert.rejects(restart().mutate("download","3",port),{name:"QuotaExceededError"});
  const sw = restart();
  assert.equal(await (await sw.fromPack("/a")).text(),"old");
  assert.equal((await sw.packStatus()).partial["3"].doneFiles,1);
  quota.full = false;
  const counts:number[]=[];
  await sw.mutate("download","3",{postMessage:({doneFiles}:{doneFiles:number})=>counts.push(doneFiles)});
  assert.deepEqual(counts,[1,2]);
  await (await caches.open("vt-pack-files-v2")).delete("/_vt/file/"+encodeURIComponent(hash("same")));
  const status = await sw.packStatus();
  assert.equal(status.missing["3"],1);
  assert.equal(status.installed["3"],undefined);
  assert.equal(status.remaining["3"],4);
  log.length=0;
  await sw.mutate("download","3",port);
  assert.deepEqual(log,["/b"]);
  assert.equal(await (await sw.fromPack("/b")).text(),"same");
});
