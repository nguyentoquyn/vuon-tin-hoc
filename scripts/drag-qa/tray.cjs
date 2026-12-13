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
    const origin =
      "http://127.0.0.1:" + server.address().port + "/game/arcade/?khu=thi";
    const list = await browser.newPage();
    await list.goto(origin);
    await list.waitForSelector(".ct-machine");
    const machines = await list.locator(".ct-machine").evaluateAll((links) =>
      links.map((a) => ({
        id: new URL(a.href).searchParams.get("may"),
        levels:
          a
            .querySelector(".ct-ticket span")
            .textContent.split("/")[1]
            .trim()
            .split(" ")[0] * 1,
      })),
    );
    assert.equal(
      machines.reduce((sum, m) => sum + m.levels, 0),
      338,
    );
    await list.close();
    const rows = [];
    await Promise.all(
      [
        [360, 800],
        [820, 1100],
        [1440, 960],
      ].map(async ([width, height]) => {
        const touch = width !== 1440;
        const context = await browser.newContext({
          viewport: { width, height },
          isMobile: touch,
          hasTouch: touch,
        });
        const p = await context.newPage(),
          t = await context.newCDPSession(p);
        p.setDefaultTimeout(10000);
        const undo = p.locator(".ct-actions button").first();
        for (const { id, levels } of machines) {
          if (process.argv.length > 2 && !process.argv.slice(2).includes(id))
            continue;
          for (let level = 1; level <= levels; level++) {
            const row = { id, level, width };
            try {
              await p.goto(origin + "&may=" + id + "&man=" + level);
              await p.waitForFunction(() =>
                document.querySelector(".ct-bench"),
              );
              if (!(await p.locator(".ct-move").count())) break;
              assert.equal(
                await p.locator(".ct-stage [aria-current]").innerText(),
                String(level),
              );
              const [a, b] = await p.locator(".ct-move").evaluate((el) => {
                el.scrollIntoView({ block: "center", behavior: "instant" });
                const center = (e) => {
                  const r = e.getBoundingClientRect();
                  return [r.x + r.width / 2, r.y + r.height / 2];
                };
                const pts = [
                  ...el.querySelectorAll(
                    "button:enabled:not([aria-disabled=true])",
                  ),
                ].filter((e) => {
                  const [x, y] = center(e);
                  return e.contains(document.elementFromPoint(x, y));
                });
                return [
                  center(pts[0]),
                  center(el.querySelector(".ct-move-tray")),
                ];
              });
              const [[x, y], [u, v]] = width === 820 ? [b, a] : [a, b];
              row.path = [x, y, u, v].map(Math.round);
              assert(
                x > 0 &&
                  x < width &&
                  u > 0 &&
                  u < width &&
                  y > 0 &&
                  y < height &&
                  v > 0 &&
                  v < height,
                "outside",
              );
              if (touch) {
                for (let i = 0; i <= 6; i++)
                  await t.send("Input.dispatchTouchEvent", {
                    type: i ? "touchMove" : "touchStart",
                    touchPoints: [
                      { x: x + ((u - x) * i) / 6, y: y + ((v - y) * i) / 6 },
                    ],
                  });
                await t.send("Input.dispatchTouchEvent", {
                  type: "touchEnd",
                  touchPoints: [],
                });
              } else {
                await p.mouse.move(x, y);
                await p.mouse.down();
                await p.mouse.move(u, v, { steps: 8 });
                await p.mouse.up();
              }
              await p.waitForTimeout(45);
              const state = await p.evaluate(() => [
                document.querySelector(".ct-move-tray>span:last-child")
                  .textContent,
                document.querySelector(".ct-move-float").hidden,
                document.documentElement.scrollWidth - innerWidth,
              ]);
              assert.deepEqual(state, ["1", true, 0]);
              assert(await undo.isEnabled());
              await undo.evaluate((button) => { if(button instanceof HTMLButtonElement) button.click() });
              assert(await undo.isDisabled());
            } catch (e) {
              row.error = e.message.slice(0, 170);
              console.log(row);
            }
            rows.push(row);
            if (rows.length % 30 === 0) {
              console.log("checked", rows.length);
              fs.writeFileSync(".astro/tray43.json", JSON.stringify(rows));
            }
          }
        }
      }),
    );
    fs.writeFileSync(".astro/tray43.json", JSON.stringify(rows));
    console.log(rows.length, rows.filter((r) => r.error).length);
    if (rows.some((r) => r.error) || (!process.argv[2] && rows.length !== 603))
      process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
});
