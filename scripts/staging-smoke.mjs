// Run from the repo root against the exact staging build currently in dist.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { siteOrigin } from "./site-origin.mjs";

const origin = siteOrigin(process.argv[2] || process.env.STAGING_URL);
assert(origin, "Cần địa chỉ HTTPS của bản thử. Ví dụ: node scripts/staging-smoke.mjs https://staging.example.org");
const csp = readFileSync("dist/_headers", "utf8").match(/Content-Security-Policy: (.+)/i)?.[1].trim();
assert(csp, "Thiếu CSP trong dist/_headers");
const runtime = readdirSync("dist/python-runtime", { recursive: true }).map(f => f.replaceAll("\\", "/"));
const checks = [
  ["/", /^text\/html$/, "Học Tin học"],
  ["/bai-hoc/tim-kiem/", /^text\/html$/, "Tìm kiếm tuần tự"],
  ["/game/", /^text\/html$/, "Xưởng Bíp"],
  ["/khong-ton-tai/", /^text\/html$/, "Không tìm thấy trang", 404],
  ["/sw.js", /^(application|text)\/javascript$/],
  ["/game/sw.js", /^(application|text)\/javascript$/],
  ["/manifest.webmanifest", /^application\/(manifest\+json|json)$/],
  ["/game/manifest.webmanifest", /^application\/(manifest\+json|json)$/],
  ["/robots.txt", /^text\/plain$/],
];
for (const [name, mime] of [["pyodide.mjs", /^(application|text)\/javascript$/], ["pyodide.asm.wasm", /^application\/wasm$/]]) {
  const file = runtime.find(f => f.endsWith("/" + name));
  assert(file, "Thiếu " + name);
  checks.push(["/python-runtime/" + file, mime]);
}

for (const [route, mime, title, status = 200] of checks) {
  try {
    const response = await fetch(origin + route, { redirect: "error", signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, status, "HTTP " + response.status);
    const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() || "";
    assert.match(type, mime, "Sai MIME " + type);
    if (title) {
      const html = await response.text();
      assert(html.match(/<title>(.*?)<\/title>/i)?.[1].includes(title), "Không đúng tiêu đề Vườn Tin Học");
      assert.match(html, /<meta name="robots" content="noindex\b/i, "Thiếu noindex");
      const actual = response.headers.get("content-security-policy");
      assert(actual, "Hosting không trả CSP");
      assert(actual === csp, "CSP khác bản dựng");
    } else {
      const bytes = Buffer.from(await response.arrayBuffer());
      assert(bytes.equals(readFileSync("dist" + route)), "Nội dung khác bản dựng");
      if (route.endsWith("/sw.js"))
        assert.match(response.headers.get("cache-control") || "", /\b(no-cache|no-store|max-age=0)\b/i, "Worker có thể bị lưu quá lâu");
    }
    console.log("PASS", route);
  } catch (error) {
    console.error("FAIL", route, error.message, error.cause?.message || "");
    process.exitCode = 1;
  }
}
