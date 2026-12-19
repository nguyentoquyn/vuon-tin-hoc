import { createHash } from "node:crypto";
import { writeFile, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
import path from "node:path";

const hashes = new Set();
export function inspectPage(html, file) {
  // Hash exact emitted script text after HTML newline normalization.
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>(.*?)<\/script>/gis)) {
    // Structured data is inert, not an executable script.
    if (/\stype="application\/(?:ld\+)?json"/i.test(attrs)) continue;
    const src = /\bsrc=["']([^"']+)["']/i.exec(attrs)?.[1];
    if (src) {
      assert.match(src, /^\/(?![\/\\])/, file);
    } else if (body) {
      const hash = createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64");
      hashes.add("'sha256-" + hash + "'");
    }
  }
}

export async function writePolicy(dist) {
  for (const name of await readdir(dist, { recursive: true })) {
    assert.doesNotMatch(name, /(^|[\\/])(?:\.env(?:\..*)?|\.git|node_modules)(?:[\\/]|$)|\.(?:map|pem|key|pfx)$/i, name);
  }
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval' " + [...hashes].sort().join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; ");
  assert.ok(Buffer.byteLength(policy) < 1950, "CSP exceeds static host header limit");
  await writeFile(path.join(dist, "_headers"), `/*
  Content-Security-Policy: ${policy}
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
/sw.js
  Cache-Control: no-cache
/game/sw.js
  Cache-Control: no-cache
/manifest.webmanifest
  Content-Type: application/manifest+json
/game/manifest.webmanifest
  Content-Type: application/manifest+json
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
/pack-sizes.json
  Cache-Control: no-cache
/tim-nhanh.json
  Cache-Control: no-cache
/packs/*
  Cache-Control: no-cache
/offline-packs.json
  Cache-Control: no-cache
/game/offline-index.json
  Cache-Control: no-cache
`);
}
