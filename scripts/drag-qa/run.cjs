const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const server = http.createServer((req, res) => {
  let file = path.resolve("dist", "." + decodeURI(req.url.split("?")[0]));
  if (
    file !== path.resolve("dist") &&
    !file.startsWith(path.resolve("dist") + path.sep)
  )
    return res.end();
  if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory())
    file += "/index.html";
  res.setHeader(
    "Content-Type",
    {
      mjs: "text/javascript",
      html: "text/html",
      css: "text/css",
      js: "text/javascript",
      woff2: "font/woff2",
      svg: "image/svg+xml",
      json: "application/json",
      wasm: "application/wasm",
    }[file.split(".").pop()] || "application/octet-stream",
  );
  fs.createReadStream(file)
    .on("error", () => {
      res.statusCode = 404;
      res.end();
    })
    .pipe(res);
});
server.listen(0, "127.0.0.1", async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const assert = require("node:assert/strict");
  try {
    const omit = new Set([
      "bfs",
      "icpc-cay-lca-rmq-euler",
      "day-con-tang-dai-nhat",
      "heap-hang-doi-uu-tien",
      "icpc-queue-gop-bang-hai-ngan",
      "cay-fenwick-tong-tich-luy",
      "icpc-giao-doan-thang-toa-do-nguyen",
      "sparse-table-truy-van-tinh",
      "bfs-duong-di-tren-luoi",
      "hsg11-dem-so-khong-cuoi-giai-thua",
      "tong-doan-bang-mang-tien-to",
      "ucln-euclid-vong-lap",
    ]);
    const ids = fs
      .readdirSync("dist/mo-phong")
      .filter(
        (id) =>
          !omit.has(id) &&
          fs.existsSync("dist/mo-phong/" + id + "/index.html") &&
          fs
            .readFileSync("dist/mo-phong/" + id + "/index.html", "utf8")
            .includes("ve-editor"),
      );
    assert.equal(ids.length, 156);
    const rows = [],
      origin = "http://127.0.0.1:" + server.address().port;
    const handlers = ["graph", "extra", "math"].map((n) =>
      require("./" + n + ".cjs"),
    );
    const jobs = ids.flatMap((id) =>
      [
        [360, 800],
        [820, 1100],
        [1440, 960],
      ].map(([width, height]) => ({ id, width, height })),
    );
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        const pool = {};
        while (jobs.length) {
          const { id, width, height } = jobs.shift();
          const mobile = width < 1000;
          if (!pool[width]) {
            const c = await browser.newContext({
              viewport: { width, height },
              hasTouch: mobile,
              isMobile: mobile,
            });
            const p = await c.newPage();
            p.setDefaultTimeout(3000);
            pool[width] = { p, t: await c.newCDPSession(p) };
          }
          const { p, t } = pool[width];
          const row = { id, width };
          const error = (e) => (row.error = e.message);
          p.on("pageerror", error);
          try {
            await p.goto(origin + "/mo-phong/" + id + "/");
            await p.waitForFunction(
              () => !document.querySelector("astro-island[ssr]"),
            );
            const editor = p.locator(".ve-editor");
            await editor.evaluate((el) =>
              el.scrollIntoView({ block: "center", behavior: "instant" }),
            );
            const value = () => p.locator(".lab-input textarea").inputValue();
            const old = await value();
            const drag = async (a, b) => {
              const point = async (l) => {
                if (Array.isArray(l)) return l;
                if (typeof l === "string") l = p.locator(l).first();
                if (typeof l.boundingBox !== "function") return [l.x, l.y];
                const r = await l.boundingBox();
                return [r.x + r.width / 2, r.y + r.height / 2];
              };
              const [x, y] = await point(a),
                [u, v] = await point(b);
              row.path = [x, y, u, v].map(Math.round);
              assert(
                x >= 0 &&
                  x < width &&
                  y >= 0 &&
                  y < height &&
                  u >= 0 &&
                  u < width &&
                  v >= 0 &&
                  v < height,
                "outside viewport",
              );
              const checkPreview = async () => {
                // Pointer moves are continuous React events. Sample after Chrome paints the last move.
                await p.evaluate(
                  () =>
                    new Promise((resolve) =>
                      requestAnimationFrame(() =>
                        requestAnimationFrame(() => resolve()),
                      ),
                    ),
                );
                const box = await editor.evaluate((el) =>
                  el
                    .querySelector('[class$="-ghost"]')
                    ?.getBoundingClientRect()
                    .toJSON(),
                );
                if (!box) return;
                row.preview = true;
                if (
                  Math.abs(box.x + box.width / 2 - u) >= 12 ||
                  Math.abs(box.y + box.height / 2 - v) >= box.height
                )
                  row.error = "detached preview " + JSON.stringify(box);
              };
              const preview = await editor
                .locator(
                  ".se-work,.sqe,.nme,.fe-board,.xe:not(:has(.xe-plane)),.dpe-lane",
                )
                .count();
              if (mobile) {
                for (let i = 0; i <= 6; i++)
                  await t.send("Input.dispatchTouchEvent", {
                    type: i ? "touchMove" : "touchStart",
                    touchPoints: [
                      { x: x + ((u - x) * i) / 6, y: y + ((v - y) * i) / 6 },
                    ],
                  });
                if (preview) await checkPreview();
                await t.send("Input.dispatchTouchEvent", {
                  type: "touchEnd",
                  touchPoints: [],
                });
              } else {
                await p.mouse.move(x, y);
                await p.mouse.down();
                await p.mouse.move(u, v, { steps: 8 });
                if (preview) await checkPreview();
                await p.mouse.up();
              }
              await p.waitForTimeout(60);
            };
            if (await p.locator(".se-work").count())
              await drag(".se-bank button", ".se-slots button");
            else
              for (const handle of handlers)
                if (await handle(p, drag, id)) break;
            assert(row.path, "unhandled");
            assert((await value()) !== old, "unchanged");
            assert(
              !(await editor.locator('[class$="-ghost"]').count()),
              "ghost remains",
            );
            await p.locator(".ve-tools button").first().click();
            assert((await value()) === old, "undo");
          } catch (e) {
            row.error = e.message.slice(0, 130);
          }
          p.off("pageerror", error);
          if (row.error) console.log("FAIL", id, width, row.error, row.path);
          rows.push(row);
          if (rows.length % 30 === 0) console.log(rows.length);
        }
      }),
    );
    fs.writeFileSync(".astro/drag-qa.json", JSON.stringify(rows));
    console.log(
      "Passed",
      rows.filter((r) => !r.error).length,
      "/",
      rows.length,
    );
    if (rows.some((r) => r.error)) process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
});
