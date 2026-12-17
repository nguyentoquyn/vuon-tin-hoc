import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { inspectPage, writePolicy } from "./release-policy.mjs";
import { checkMetadata, writeDiscovery } from "./seo.mjs";
const dist = path.resolve("dist");
const origin = "https://vuontin.invalid";
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((e) =>
        e.isDirectory()
          ? htmlFiles(path.join(dir, e.name))
          : e.name.endsWith(".html")
            ? [path.join(dir, e.name)]
            : [],
      ),
    )
  ).flat();
}
const pages = await htmlFiles(dist);
const urls = new Set();
const embeddedLabs = new Set();
const embeddedMachines = new Set();
const studioLinks=new Map(), starters=new Map();
for (const file of pages) {
  const html = await readFile(file, "utf8");
  inspectPage(html, file);
  const url =
    "/" +
    path
      .relative(dist, file)
      .split(path.sep)
      .join("/")
      .replace(/index\.html$/, "");
  urls.add(url);
  checkMetadata(html, url);
  for(const [,href,studio] of html.matchAll(/<a href="([^"]+)" data-studio-link="([a-z]+)"/g)){
    const id=(url.startsWith("/cheatsheet/")?"phieu/":"")+url.split("/")[2];
    const route=studio==="python"?"san-choi-python":studio+"-studio";
    assert.equal(href,"/"+route+"/#"+(studio==="sql"?"":"hoc=")+id,url);
    if(studio!=="sql")studioLinks.set(href,url);
  }
  const payload=html.match(/<script [^>]*id="practice-(python|web|data|logic)"[^>]*>(.*?)<\/script>/s);
  if(payload){
    const entries=JSON.parse(payload[2]);
    assert.ok(entries.length,url);
    for(const {id,data,source} of entries){
      const href=url+"#hoc="+id;
      assert.ok(data.task?.trim()&&!starters.has(href),href);
      starters.set(href,source);
    }
  }
  if (url.startsWith("/bai-hoc/")) {
    assert.match(html, /id="lesson-review"/, url);
    assert.doesNotMatch(html, /<iframe\b/, url + " không tải trước bàn chơi");
    const launches = [...html.matchAll(/data-launch="(game|simulation)"[^>]*?\shref="([^"]+)"/g)];
    if (launches.length) assert.match(html, /id="thuc-hanh-cung-bip"/, url);
    for (const [,kind,href] of launches) {
      const dest = new URL(href.replaceAll("&amp;", "&"),origin);
      if (kind === "simulation") {
        assert.match(dest.pathname,/^\/mo-phong\/.+\/$/,url);
        embeddedLabs.add(dest.pathname);
      } else if (dest.pathname === "/game/arcade/") {
        assert.ok(dest.searchParams.get("may"),url);
        assert.equal(dest.searchParams.get("man"),"1",url);
        embeddedMachines.add(dest.searchParams.get("may"));
      } else {
        assert.equal(dest.pathname,"/game/choi/",url);
        assert.ok(dest.searchParams.get("man"),url);
      }
    }
  }
  assert.match(html, /<html lang="vi"/, file);
  assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, file + " cần một tiêu đề chính");
  // Inline lessons can quote href="..." or src="..." as text in code samples.
  for (const match of html.replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, block => block.replace(/(^|>)([^<]*)/g, "$1")).matchAll(
    /\b(?:href|src|component-url|renderer-url)="([^"]+)"/g,
  )) {
    const target = new URL(
      match[1].replaceAll("&amp;", "&"),
      new URL(url, origin),
    );
    if (target.origin !== origin) continue;
    const dest = decodeURIComponent(target.pathname);
    const local = path.join(dist, dest, dest.endsWith("/") ? "index.html" : "");
    await access(local).catch(() => {
      throw Error("Liên kết hỏng: " + url + " → " + dest);
    });
  }
}
assert.deepEqual(studioLinks,starters,"Liên kết phải mở đúng ví dụ và trở về đúng nguồn");
for(const links of Object.values(JSON.parse(await readFile(path.join(dist,"chuong-trinh/sgk.json"),"utf8")).links)){
  for(const {url} of links)if(url.includes("#hoc="))assert.ok(starters.has(url),url);
}
const minimum = { "bai-hoc": 12, "mo-phong": 4, "tro-choi": 4, cheatsheet: 6 };
for (const [type, count] of Object.entries(minimum))
  assert.ok(
    [...urls].filter((u) => u.startsWith("/" + type + "/")).length >= count,
    "Thiếu học liệu " + type,
  );
const experiment = "/mo-phong/phong-thi-nghiem/";
assert.ok(urls.has(experiment));
assert.match(await readFile(path.join(dist, experiment, "index.html"), "utf8"), /class="experiment-lab"/);
// The comparison workspace accepts custom inputs across lessons.
for (const url of urls) if (url !== experiment && /^\/mo-phong\/[^/]+\/$/.test(url)) assert.ok(embeddedLabs.has(url),url);
assert.ok(embeddedMachines.size >= 83);
const gamePages = ["/game/", "/game/quan-dao/", "/game/arcade/", "/game/choi/"];
for (const url of ["/", "/thu-vien/", "/chuong-trinh/", ...gamePages])
  assert.ok(urls.has(url), url);

const home = await readFile(path.join(dist, "index.html"), "utf8");
const curriculum = await readFile(path.join(dist, "chuong-trinh", "index.html"), "utf8");
for (let grade = 3; grade <= 12; grade++) {
  assert.ok(home.includes(`href="/chuong-trinh/sgk/#lop=${grade}"`), `Thiếu đường dẫn lớp ${grade} ở trang chủ`);
  assert.ok(curriculum.includes(`id="lop-${grade}"`), `Thiếu phần lớp ${grade}`);
  assert.ok(curriculum.includes(`href="/thu-vien/?grade=${grade}"`), `Thiếu thư viện lớp ${grade}`);
}

const app = JSON.parse(await readFile(path.join(dist,"manifest.webmanifest"),"utf8"));
assert.equal(app.display, "standalone");
const worker = await readFile(path.join(dist,"sw.js"),"utf8");
const config = JSON.parse(worker.match(/^const manifest = (.*);/)[1]);
for (const url of [app.start_url,"/ngoai-tuyen/", ...app.icons.map(icon=>icon.src)])
  assert.ok(config.shell.includes(url), "Thiếu tài nguyên ngoại tuyến " + url);
for (const url of [...config.shell,...config.reader])
  await access(path.join(dist,url,url.endsWith("/") ? "index.html" : ""));
assert.ok(config.reader.some(url=>url.endsWith(".css")));
assert.ok(config.reader.some(url=>url.endsWith(".js")));

const catalog = JSON.parse(await readFile(path.join(dist,"tim-nhanh.json"),"utf8"));
const {packs, sizesIntegrity, version} = JSON.parse(await readFile(path.join(dist,"offline-packs.json"),"utf8"));
const indexBytes = await readFile(path.join(dist,"pack-sizes.json"));
assert.equal(sizesIntegrity, "sha256-"+createHash("sha256").update(indexBytes).digest("base64"));
const sizes = JSON.parse(indexBytes);
assert.equal(new Set(sizes.files.map(([hash])=>hash)).size, sizes.files.length);
assert.deepEqual(Object.keys(sizes.packs).sort(), Object.keys(packs).sort());
const usedIndices = new Set();
const catalogDigest = createHash("sha256");
assert.ok(config.shell.includes("/offline-packs.json"));
for (const id of [...Array.from({length:10},(_,i)=>String(i+3)), "sim","python"]) {
  const bytes = await readFile(path.join(dist,"packs",id+".json"));
  catalogDigest.update(id).update(bytes);
  const digest = createHash("sha256").update(bytes).digest();
  assert.equal(packs[id].integrity, "sha256-"+digest.toString("base64"));
  assert.equal(packs[id].version, digest.toString("hex").slice(0,20));
  const files = JSON.parse(bytes);
  const unique = new Map(files.map(file=>[file.hash,file.size]));
  const indices = sizes.packs[id];
  assert.equal(indices.length,unique.size);
  for (const index of indices) {
    assert.ok(Number.isInteger(index) && index>=0 && index<sizes.files.length);
    usedIndices.add(index);
  }
  assert.deepEqual(indices.map(index=>sizes.files[index]), [...unique], "Sai dung lượng gói "+id);
  const paths = new Set(files.map(file=>file.url));
  assert.equal(paths.size,files.length);
  assert.equal(packs[id].bytes,files.reduce((sum,file)=>sum+file.size,0));
  if (id === "python") {
    assert.ok(paths.has("/thi-thu/"));
    assert.ok(files.some(file=>file.url.includes("pythonTrace.worker-")));
    assert.ok(files.some(file=>file.url.includes("pythonJudge.worker-")));
    assert.ok(files.some(file=>file.url.includes("/LessonPythonTrace.")));
    for (const name of ["pyodide.mjs","pyodide.asm.mjs","pyodide.asm.wasm","python_stdlib.zip","pyodide-lock.json"])
      assert.ok(files.some(file=>file.url.endsWith("/"+name)),name);
    continue;
  }
  assert.ok(paths.has("/mo-phong/") && paths.has("/thu-vien/") && paths.has("/tim-nhanh.json"));
  assert.ok(files.some(file=>file.url.includes("/PreviewTrace.")));
  if (id !== "sim") assert.ok(paths.has("/chuong-trinh/"+id+".json"));
  for (const [url,,,grades] of catalog) {
    if (id==="sim" ? url.startsWith("/mo-phong/") :
        !url.startsWith("/tro-choi/") && !url.startsWith("/game/arcade/?") && grades.split(", ").includes(id))
      assert.ok(paths.has(url),"Gói "+id+" thiếu "+url);
  }
}
assert.equal(usedIndices.size, sizes.files.length);
assert.equal(version,catalogDigest.digest("hex").slice(0,20));

const offline = JSON.parse(await readFile(path.join(dist, "game", "offline-index.json"), "utf8"));
// Direct machine links share the Arcade shell and its separate Game packs.
const machineUrls = catalog.map(row=>row[0]).filter(url=>url.startsWith("/game/arcade/?"));
assert.ok(machineUrls.length && new Set(machineUrls).size===machineUrls.length);
for(const url of machineUrls){
  assert.match(url,/^\/game\/arcade\/\?khu=thi&may=[a-z0-9-]+&man=1$/);
  assert.ok(offline.shell.some(asset=>asset.url===url.split("?")[0]),url);
}
// Game art is discovered through bundle references, including lazy screens.
for (const file of ["bip.svg", "ban-do.webp", "may-xep-lenh.webp", "may-doan-buoc.webp", "may-tim-loi.webp", "may-dung-man-hinh.webp", "may-cong-bit.webp"]) {
  assert.ok(offline.shell.some(asset => asset.url === "/game/art/" + file), file);
}
for (const url of gamePages) assert.ok(offline.shell.some((asset) => asset.url === url), url);
for (const band of ["tieu-hoc", "thcs", "thpt"]) {
  assert.equal(offline.packs[band]?.url, `/game/goi/${band}.json`);
}
for (const asset of [...offline.shell, ...Object.values(offline.packs)]) {
  const local = path.join(dist, asset.url, asset.url.endsWith("/") ? "index.html" : "");
  const bytes = await readFile(local);
  assert.equal(bytes.length, asset.size, asset.url);
  assert.equal("sha256-" + createHash("sha256").update(bytes).digest("base64"), asset.hash, asset.url);
}
await writePolicy(dist);
await writeDiscovery(dist);
console.log(
  "Đã kiểm tra " +
    pages.length +
    " trang tĩnh, liên kết nội bộ và tài nguyên tải trang.",
);
