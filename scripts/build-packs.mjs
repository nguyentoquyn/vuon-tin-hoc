import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { pythonPack } from "./python-pack.mjs";

const digest = (data) => createHash("sha256").update(data).digest();

export async function buildPacks(dir, assets, read) {
  const shelf = JSON.parse(await read("/chuong-trinh/sgk.json"));
  const catalog = JSON.parse(await read("/tim-nhanh.json"));
  const bundled = new Set(assets.filter((url) => !url.endsWith(".map")));
  const groups = {};
  const library = ["/thu-vien/", "/tim-nhanh.json", "/mo-phong/"];
  const simulations = catalog
    .map((row) => row[0])
    .filter((path) => path.startsWith("/mo-phong/"));
  function add(id, title, items, extra) {
    const unique = [...new Set(items)];
    groups[id] = {
      title,
      count: unique.length,
      urls: [...new Set([...extra, ...unique])],
    };
  }
  for (let grade = 3; grade <= 12; grade++) {
    const topicUrl = "/chuong-trinh/" + grade + ".json";
    const topics = JSON.parse(await read(topicUrl));
    const assigned = catalog
      .filter((row) => row[3].split(", ").includes(String(grade)))
      .map((row) => row[0]);
    const linked = topics.flatMap((topic) =>
      topic.links.map((link) => link.url),
    );
    const sgk = shelf.books.filter(book => book.grade === grade)
      .flatMap(book => book.chapters).flatMap(chapter => chapter.lessons)
      .flatMap(lesson => [...lesson.slugs, ...(lesson.sheets ?? []).map(slug => "sheet:" + slug)])
      .flatMap(key => shelf.links[key].map(link => link.url));
    const items = [...assigned, ...linked, ...sgk].filter((path) =>
      /^\/(bai-hoc|cheatsheet|mo-phong)\//.test(path),
    );
    add(String(grade), "Lớp " + grade, items, [
      ...library,
      "/chuong-trinh/",
      topicUrl,
    ]);
  }
  add("sim", "Tất cả mô phỏng", simulations, library);
  add(
    "python",
    "Python ngoại tuyến",
    ["/luyen-python/", "/san-choi-python/", "/doc-ma/", "/phong-kham/", "/thi-thu/", "/bai-hoc/python-lap-trinh-co-ban/", "/bai-hoc/python-vong-lap-while/"],
    await pythonPack(dir),
  );

  const all = [
    ...new Set([
      ...bundled,
      ...Object.values(groups).flatMap((group) => group.urls),
    ]),
  ].sort();
  const files = new Map();
  const references = new Map();
  const version = createHash("sha256");
  // Bound memory and open file handles even for the full THPT catalogue.
  for (let i = 0; i < all.length; i += 24) {
    const batch = await Promise.all(
      all.slice(i, i + 24).map(async (url) => {
        const data = await read(url);
        // Astro embeds hydration entry points, lazy imports and worker URLs
        // in HTML and JS. Read the filenames once, including relative imports.
        if (
          url.endsWith("/") ||
          (/\.(js|css|mjs)$/.test(url) && bundled.has(url))
        ) {
          const dependencies = new Set();
          for (const [, name] of data
            .toString()
            .matchAll(/(?:_astro\/|\.\/)([\w.@-]+)/g)) {
            const target = "/_astro/" + name;
            if (bundled.has(target)) dependencies.add(target);
          }
          references.set(url, dependencies);
        }
        return {
          url,
          size: data.length,
          hash: "sha256-" + digest(data).toString("base64"),
        };
      }),
    );
    for (const file of batch) files.set(file.url, file);
  }
  const packs = {};
  const sizes = { files: [], packs: {} };
  const byHash = new Map();
  await mkdir(new URL("packs/", dir), { recursive: true });
  for (const [id, { title, count, urls }] of Object.entries(groups)) {
    // Set iteration visits newly discovered imports and naturally stops on cycles.
    const closure = new Set(urls);
    for (const url of closure)
      for (const target of references.get(url) ?? []) closure.add(target);
    const entries = [...closure].sort().map((url) => files.get(url));
    const list = JSON.stringify(entries);
    version.update(id).update(list);
    const hash = digest(list);
    packs[id] = {
      title,
      count,
      bytes: entries.reduce((sum, file) => sum + file.size, 0),
      integrity: "sha256-" + hash.toString("base64"),
      version: hash.toString("hex").slice(0, 20),
    };
    const indices = new Set();
    for (const { hash, size } of entries) {
      if (!byHash.has(hash)) {
        byHash.set(hash, sizes.files.length);
        sizes.files.push([hash, size]);
      }
      indices.add(byHash.get(hash));
    }
    sizes.packs[id] = [...indices];
    await writeFile(new URL("packs/" + id + ".json", dir), list);
  }
  const index = JSON.stringify(sizes);
  await writeFile(new URL("pack-sizes.json", dir), index);
  const info = {
    version: version.digest("hex").slice(0, 20),
    sizesIntegrity: "sha256-" + digest(index).toString("base64"),
    packs,
  };
  await writeFile(new URL("offline-packs.json", dir), JSON.stringify(info));
  return info;
}
