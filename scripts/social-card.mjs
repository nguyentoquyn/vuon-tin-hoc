/** Regenerate the social card locally with node scripts/social-card.mjs and Chrome. */
import { chromium } from "playwright-core";
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const output = new URL("../public/social/", import.meta.url);
const font = new URL("../node_modules/@fontsource-variable/bricolage-grotesque/", import.meta.url);
const styles = (await readFile(new URL("index.css", font), "utf8"))
  .replaceAll("url(./files/", "url(" + font.href + "files/");
const art = new URL("../public/game/art/", import.meta.url);
const image = async (part, classes) => {
  const bytes = await readFile(new URL("bip-" + part + ".webp", art));
  return `<img class="${classes}" src="data:image/webp;base64,${bytes.toString("base64")}">`;
};
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(new URL("index.css", font).href);
  await page.setContent(`<!DOCTYPE html><html lang="vi"><style>
    ${styles}
    body{margin:0;background:radial-gradient(circle at 77% 52%,#214638,transparent 45%),#090a0c;color:#f3f4f6;font-family:"Bricolage Grotesque Variable";overflow:hidden}
    .grid{position:absolute;inset:0;background:radial-gradient(#9ee8cf35 1.6px,transparent 2px) center/28px 28px;mask-image:linear-gradient(90deg,transparent 37%,black)}
    main{position:absolute;left:78px;top:127px}
    header{display:flex;gap:14px;align-items:center;color:#9ee8cf;font-size:30px;font-weight:700}
    h1{font-size:96px;letter-spacing:-4px;line-height:1.15;margin:23px 0 20px -6px;font-weight:800}
    h1 span{color:#9ee8cf}
    p{font-size:48px;letter-spacing:-1.4px;margin:0;font-weight:600;line-height:1.12}
    b{color:#ffd292}
    .bot{position:absolute;left:687px;top:100px;width:430px;height:430px}
    .bot:before{content:"";position:absolute;inset:93% 18% -3%;border-radius:100%;background:#070e10}
    img{position:absolute;object-fit:contain}
    .foot{top:75%;width:26%;height:25%;left:25%}
    .foot.r{left:51%;transform:scaleX(-1)}
    .arm{top:54%;width:42%;height:35%;left:-2%;transform-origin:82% 12%;transform:rotate(45deg)}
    .arm.r{left:62%;transform-origin:50% 50%;transform:scaleX(-1)}
    .torso{left:23%;top:47%;width:57%;height:40%}
    .head{left:15%;top:-3%;width:73%;height:62%;transform:rotate(-9deg)}
  </style><div class="grid"></div>
  <main><header><svg width="45" height="42" viewBox="0 0 28 26" fill="currentColor">
    <path d="M13 20Q12 6 27 3Q28 17 13 17M12 19Q1 20 1 9Q13 8 12 19"/>
    <path d="M14 24Q11 15 20 10" stroke="currentColor" stroke-width="2" fill="none"/></svg>Tin học phổ thông · Lớp 3–12</header>
    <h1>Vườn <span>Tin Học</span></h1>
    <p>Học Tin học bằng cách<br><b>tự tay làm.</b></p>
    <svg width="216" height="17" viewBox="0 0 320 19"><path fill="#ffd292" d="M2 16Q74 -6 313 5Q321 6 316 10Q136 3 3 19Z"/></svg>
  </main>
  <svg width="1200" height="630" fill="#ffd292"><path id="star" d="M0-27Q2-2 22 0Q2 2 0 27Q-2 2-22 0Q-2-2 0-27" transform="translate(1070 140)"/><use href="#star" x="40" y="35" transform="translate(555 88) scale(.5)"/><use href="#star" x="-383" y="322"/></svg>
  <div class="bot">${await image("chan","foot")}${await image("chan","foot r")}${await image("tay","arm")}${await image("tay","arm r")}${await image("than","torso")}${await image("dau","head")}</div>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    if (![...document.fonts].some(face => face.status === "loaded")) throw Error("Missing social card font");
    await Promise.all([...document.images].map(img => img.decode()));
  });
  await mkdir(output, { recursive: true });
  await page.screenshot({ path: fileURLToPath(new URL("vuon-tin.png", output)) });
} finally {
  await browser.close();
}

