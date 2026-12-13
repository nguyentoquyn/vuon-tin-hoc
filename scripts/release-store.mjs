import { createHash } from "node:crypto";
import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const store = path.resolve(".releases");
const sha = data => createHash("sha256").update(data).digest("hex");

export function inventory(root) {
  const files = [];
  function scan(folder) {
    for (const name of readdirSync(folder).sort()) {
      const file = path.join(folder, name);
      const stat = lstatSync(file);
      if (stat.isDirectory()) scan(file);
      else {
        assert(stat.isFile(), "Không nhận liên kết hoặc tệp đặc biệt " + file);
        files.push([path.relative(root,file).split(path.sep).join("/"),sha(readFileSync(file))]);
      }
    }
  }
  assert(lstatSync(root).isDirectory());
  scan(root);
  return JSON.stringify(files);
}

export function verify(id) {
  assert.match(id ?? "", /^[a-f0-9]{24}$/, "Cần mã bản lưu gồm 24 ký tự hex");
  const folder = path.join(store,id);
  const manifest = readFileSync(path.join(folder,"sha256.json"),"utf8");
  assert(sha(manifest).slice(0,24) === id, "Sai mã danh mục bản lưu");
  const root = path.join(folder,"dist");
  assert(inventory(root) === manifest, "Bản lưu thiếu tệp hoặc đã bị thay đổi");
  return root;
}

function snapshot() {
  const root = path.resolve("dist");
  for (const name of ["index.html","404.html","sw.js","game/sw.js","_headers","robots.txt","offline-packs.json"])
    assert(lstatSync(path.join(root,name)).isFile(), name);
  const data = inventory(root);
  const id = sha(data).slice(0,24);
  mkdirSync(store,{recursive:true});
  const folder = path.join(store,id);
  try { mkdirSync(folder); } catch (error) {
    if (error.code !== "EEXIST") throw error;
    return id;
  }
  cpSync(root,path.join(folder,"dist"),{recursive:true,errorOnExist:true,force:false});
  writeFileSync(path.join(folder,"sha256.json"),data,{flag:"wx"});
  return id;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const id = process.argv[2] === "save" ? snapshot() : process.argv[2];
  const root = verify(id);
  console.log("SHA-256 OK", id, root);
  if (!readFileSync(path.join(root,"robots.txt"),"utf8").includes("Sitemap:"))
    console.log("Bản xem thử noindex. Không phát hành như bản chính thức.");
}
