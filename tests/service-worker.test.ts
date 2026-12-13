import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const origin = "https://vuontin.test";
const script = (name: string) => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const site = script("scripts/pack-worker.js") + "\n" + script("scripts/site-worker.js");
const game = script("public/game/sw.js");

function harness(code: string, headers = {}, blocked = false) {
  const saved = new Map<string, Response>();
  const jobs: Promise<unknown>[] = [];
  let dispatch: (event: unknown) => void;
  const cache = {
    keys: async () => [],
    put: async (path: string, response: Response) => saved.set(path, response),
    delete: async (path: string) => saved.delete(path),
  };
  runInNewContext(code, {
    manifest: { version: "test", shell: [], assets: ["/_astro/main.js"], reader: [] },
    self: {
      location: { origin },
      addEventListener(type: string, fn: typeof dispatch) {
        if (type === "fetch") dispatch = fn;
      },
    },
    caches: {
      async open() {
        if (blocked) throw Error("Storage unavailable");
        return cache;
      },
      async match() {
        if (blocked) throw Error("Storage unavailable");
      },
    },
    fetch: async (request: unknown) =>
      new Response(typeof request === "string" ? "canonical" : "live", {
        headers: { "Content-Type": "text/html", ...headers },
      }),
    setTimeout, clearTimeout, URL, Headers, Response,
  });
  return async (path: string, init: RequestInit = {}) => {
    let reply: Promise<Response> | undefined;
    dispatch({
      request: { url: origin + path, mode: path.startsWith("/_astro/") ? "cors" : "navigate",
        method: "GET", cache: init.cache, headers: new Headers(init.headers) },
      waitUntil(job: Promise<unknown>) { jobs.push(job); },
      respondWith(value: Promise<Response>) { reply = value; },
    });
    const response = await reply;
    await Promise.all(jobs);
    return { response, saved };
  };
}

test("Worker chính và Game bỏ qua yêu cầu riêng tư, không lưu và tải một phần", async () => {
  for (const [code, path] of [[site, "/thu-vien/"], [game, "/game/"]]) {
    for (const init of [{ cache: "no-store" }, { headers: { Authorization: "test" } },
      { headers: { Range: "bytes=0-10" } }, { headers: { "Cache-Control": "no-store" } }] as RequestInit[]) {
      assert.equal((await harness(code)(path, init)).response, undefined);
    }
  }
});

test("Không ghi phản hồi riêng tư vào bộ nhớ dùng chung", async () => {
  for (const headers of [{ "Cache-Control": "private, max-age=30" }, { "Cache-Control": "no-store" },
    { Vary: "Accept-Encoding, Cookie" }, { Vary: "Authorization" }]) {
    const { saved, response } = await harness(site, headers)("/thu-vien/");
    assert.equal(await response?.text(), "live");
    assert.equal(saved.size, 0);
  }
});

test("Trang có tham số chỉ lưu bản chuẩn để dùng ngoại tuyến", async () => {
  const { saved, response } = await harness(site)("/thu-vien/?lop=10");
  assert.equal(await response?.text(), "live");
  assert.equal(await saved.get("/thu-vien/")?.text(), "canonical");
  assert.equal(saved.size, 1);
});

test("Khi CacheStorage bị chặn vẫn tải được trang và tài nguyên trực tuyến", async () => {
  for (const path of ["/thu-vien/", "/_astro/main.js"]) {
    const { response } = await harness(site, {}, true)(path);
    assert.equal(response?.status, 200);
  }
});
