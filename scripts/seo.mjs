import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { siteOrigin } from "./site-origin.mjs";

const origin = siteOrigin(process.env.SITE_URL);
const locations = new Set(), titles = new Set(), descriptions = new Set();
const card = "/social/vuon-tin.png";

export function checkMetadata(html, route) {
  const head = html.split("</head>", 1)[0];
  const meta = new Map();
  for (const [, name, content] of head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)) {
    meta.set(name, content);
  }
  const title = head.match(/<title>(.*?)<\/title>/)?.[1];
  const description = meta.get("description");
  assert.ok(title?.includes("Vườn Tin Học") && description?.trim(), route);
  for (const network of ["og", "twitter"]) {
    assert.equal(meta.get(network + ":description"), description, route);
    assert.ok(meta.get(network + ":title"), route);
  }
  const eligible = !["/404.html", "/ngoai-tuyen/", "/game/choi/"].includes(route) && !route.startsWith("/tro-choi/");
  if (eligible) {
    assert(!titles.has(title), "Trùng tiêu đề " + route);
    assert(!descriptions.has(description), "Trùng mô tả " + route);
    titles.add(title);
    descriptions.add(description);
  }
  if (!origin || !eligible) {
    assert.match(meta.get("robots"), /^noindex\b/, route);
    assert(!meta.has("og:url"), route);
    return;
  }
  const url = origin + route;
  assert.match(meta.get("robots"), /^index\b/, route);
  assert.deepEqual([...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [url], route);
  assert.equal(meta.get("og:url"), url, route);
  assert.equal(meta.get("og:image"), origin + card, route);
  assert.equal(meta.get("twitter:image"), origin + card, route);
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1] ?? "null");
  assert.equal(schema?.url, url, route);
  assert.equal(schema.description, description.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">"), route);
  assert(!locations.has(url), route);
  locations.add(url);
}

export async function writeDiscovery(dist) {
  const image = await readFile(path.join(dist, card));
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  let robots = "User-agent: *\nAllow: /\n";
  if (origin) {
    assert(locations.size && locations.size <= 50000);
    const entries = [...locations].sort().map(url => "  <url><loc>" + url.replaceAll("&", "&amp;") + "</loc></url>");
    await writeFile(path.join(dist, "sitemap.xml"), [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries, "</urlset>", "",
    ].join("\n"));
    robots += "Sitemap: " + origin + "/sitemap.xml\n";
  }
  await writeFile(path.join(dist, "robots.txt"), robots);
  console.log(origin ? "Sitemap: " + locations.size + " URL" : "Chưa có SITE_URL. Bản xem thử dùng noindex, không xuất sitemap.");
}
