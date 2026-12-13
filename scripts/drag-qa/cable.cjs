const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const dist = path.resolve(process.env.GAME_QA_DIST || "dist");
const server = http.createServer((req, res) => {
  let file = path.resolve(dist, "." + decodeURI(req.url.split("?")[0]));
  if (
    file !== dist &&
    !file.startsWith(dist + path.sep)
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
    const ids =
      "kruskal dijkstra matching euler hamilton topo to-mau cau cay-doc-lap cay-ghep goc-dong bfs khop scc phieu duong-kinh lca prufer konig dinic minimax stack deque heap fenwick tan-suat dsu rollback sparse roi xor phien-ban hai-ngan".split(
        " ",
      );
    const cases = machines.filter((m) => ids.includes(m.id));
    assert.equal(cases.length, 33);
    assert.equal(
      cases.reduce((n, m) => n + m.levels, 0),
      132,
    );
    const rows = [];
    await Promise.all(
      [
        [360, 800],
        [820, 1100],
        [1440, 960],
      ].map(async ([width, height]) => {
        const touch = width !== 1440;
        const c = await browser.newContext({
          viewport: { width, height },
          hasTouch: touch,
          isMobile: touch,
        });
        const q = await c.newPage(),
          t = await c.newCDPSession(q);
        q.setDefaultTimeout(7500);
        for (const { id, levels } of cases) {
          for (let level = 1; level <= levels; level++) {
            if (process.argv[2] && !process.argv.slice(2).includes(id))
              continue;
            const row = { id, level, width };
            try {
              await q.goto(origin + "&may=" + id + "&man=" + level);
              const root = q.locator(".vt-cable");
              await root.evaluate((el) =>
                el.scrollIntoView({ block: "center", behavior: "instant" }),
              );
              await q.evaluate(() => document.fonts.ready);
              const undo = q.locator(".ct-actions button").first();
              const snapshot = async () =>
                root.evaluate((el) => el.firstElementChild.outerHTML);
              const before = await snapshot();
              const candidates = await root.evaluate((el) => {
                const nodes = (selector) =>
                  Array.from(el.querySelectorAll(selector), (n) => {
                    const b = n.getBoundingClientRect(),
                      x = b.x + b.width / 2,
                      y = b.y + b.height / 2;
                    return [x, y, n.contains(document.elementFromPoint(x, y))];
                  }).filter((a) => a[2]);
                return [
                  nodes("[data-pin]:not(:disabled)"),
                  nodes("[data-dock]"),
                ];
              });
              assert(candidates[0].length, "source missing");
              assert(candidates[1].length, "target missing");
              let pass = false;
              outer: for (const [x, y] of candidates[0].slice(0, 4)) {
                for (const [u, v] of candidates[1]) {
                  if (Math.hypot(x - u, y - v) < 10) continue;
                  const observe = async () =>
                    root.evaluate(async (el) => {
                      await new Promise((done) =>
                        requestAnimationFrame(() =>
                          requestAnimationFrame(done),
                        ),
                      );
                      const line = el.querySelector(".vt-cable-line");
                      const tip = el.querySelector(".vt-cable-end");
                      if (!tip || tip.hidden || line.hidden) return null;
                      const b = tip.getBoundingClientRect();
                      return [b.x + b.width / 2, b.y + b.height / 2];
                    });
                  let marker;
                  if (touch) {
                    for (let i = 0; i <= 5; i++)
                      await t.send("Input.dispatchTouchEvent", {
                        type: i ? "touchMove" : "touchStart",
                        touchPoints: [
                          {
                            x: x + ((u - x) * i) / 5,
                            y: y + ((v - y) * i) / 5,
                          },
                        ],
                      });
                    marker = await observe();
                    await t.send("Input.dispatchTouchEvent", {
                      type: "touchEnd",
                      touchPoints: [],
                    });
                  } else {
                    await q.mouse.move(x, y);
                    await q.mouse.down();
                    await q.mouse.move(u, v, { steps: 7 });
                    marker = await observe();
                    await q.mouse.up();
                  }
                  await q.waitForTimeout(40);
                  if (await undo.isEnabled()) {
                    row.path = [x, y, u, v].map(Math.round);
                    row.tip = marker?.map(Math.round);
                    assert(
                      marker && Math.hypot(marker[0] - u, marker[1] - v) < 6,
                      "detached marker",
                    );
                    pass = true;
                    break outer;
                  }
                }
              }
              assert(pass, "no accepted drag");
              assert((await snapshot()) !== before, "board unchanged");
              await undo.click();
              assert(await undo.isDisabled(), "more than 1 move");
              assert((await snapshot()) === before, "undo mismatch");
              row.overflow = await q.evaluate(
                () => document.documentElement.scrollWidth - innerWidth,
              );
              assert(row.overflow <= 2, "overflow");
              assert(
                !(await root
                  .locator(
                    "[data-lit-dock],[data-pulling],.vt-cable-line:not([hidden]),.vt-cable-end:not([hidden])",
                  )
                  .count()),
                "stale preview",
              );
            } catch (e) {
              row.error = e.message.slice(0, 120);
              console.log(row);
            }
            rows.push(row);
            if (rows.length % 20 === 0) console.log(rows.length);
            fs.writeFileSync(
              ".astro/line43" + (process.argv[2] ? "-retest" : "") + ".json",
              JSON.stringify(rows),
            );
          }
        }
      }),
    );
    if (!rows.length || rows.some((r) => r.error)) process.exitCode = 1;
    console.log("pass", rows.filter((r) => !r.error).length, rows.length);
  } finally {
    await browser.close();
    server.close();
  }
});
