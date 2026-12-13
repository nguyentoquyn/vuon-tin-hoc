// Run with node scripts/brand-icons.mjs after updating sprout.svg or navigation glyphs.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const icon = name => fileURLToPath(new URL("../public/pwa/" + name, import.meta.url));
const rasterize = (svg, size, name) =>
  sharp(Buffer.from(svg)).resize(size, size).png().toFile(icon(name));
const sprout = await readFile(icon("sprout.svg"), "utf8");
await rasterize(sprout, 48, "favicon-48.png");

// Mirror the four header glyphs with a full-bleed background for launcher masks.
const shortcuts = [
  ["library", "#99ead1", "M12 7Q8 4 2 5v14q6-1 10 2 4-3 10-2V5q-6-1-10 2v14M6 10l2 .5M16 10.5l2-.5"],
  ["grades", "#adeb78", "m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"],
  ["lab", "#79dbff", "M4 19V9m5 10V5m5 14v-5m1-11 7 4-7 4z"],
  ["game", "#ffd166", "M8 6h8q4 0 5 6l1 6q-1 4-6-1H8q-5 5-6 1l1-6q1-6 5-6ZM6 12h4m-2-2v4m7-1h.1M18 11h.1"],
];
for (const [name, color, path] of shortcuts) {
  await rasterize(`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="-4 -4 32 32">
    <rect width="32" height="32" x="-4" y="-4" fill="#101519"/>
    <path d="${path}" stroke="${color}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`, 96, name + ".png");
}
