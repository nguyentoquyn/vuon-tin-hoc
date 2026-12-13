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
    const origin = "http://127.0.0.1:" + server.address().port,
      rows = [];
    for (const [width, height] of [
      [360, 800],
      [820, 1100],
      [1440, 960],
    ]) {
      const touch = width < 1000;
      const c = await browser.newContext({
        viewport: { width, height },
        hasTouch: touch,
        isMobile: touch,
      });
      const p = await c.newPage(),
        t = await c.newCDPSession(p);
      p.setDefaultTimeout(12500);
      for (const id of ["luoi", "cua-so"])
        for (let level = 1; level <= 5; level++) {
          const row = { id, level, width };
          try {
            await p.goto(
              origin + "/game/arcade/?khu=thi&may=" + id + "&man=" + level,
            );
            const grid = id === "luoi",
              board = p.locator(grid ? ".vo-grid" : ".sq19-bars");
            await board.waitFor();
            const solution = await board.evaluate((el, grid) => {
              if (grid) {
                const cells = Array.from(el.querySelectorAll("button")).map(
                  (b) => parseInt(b.innerText),
                );
                const width =
                  getComputedStyle(el).gridTemplateColumns.split(" ").length;
                const plans = [];
                for (let i = 0; i < cells.length; i++) {
                  const prior = [
                    plans[i - width],
                    i % width ? plans[i - 1] : null,
                  ]
                    .filter(Boolean)
                    .sort((a, b) => b.sum - a.sum)[0] || { sum: 0, steps: [] };
                  plans.push({
                    steps: [...prior.steps, i],
                    sum: prior.sum + cells[i],
                  });
                }
                return plans.at(-1);
              }
              const vals = Array.from(el.querySelectorAll("span b")).map((e) =>
                Number(e.textContent),
              );
              const k = el.querySelectorAll("[data-in=true]").length;
              const sums = vals
                .slice(k - 1)
                .map((_, i) => vals.slice(i, i + k).reduce((a, b) => a + b, 0));
              const sum = (
                document
                  .querySelector(".ct-task")
                  .textContent.includes("nhỏ nhất")
                  ? Math.min
                  : Math.max
              )(...sums);
              return { steps: [0, sums.indexOf(sum)], sum };
            }, grid);
            row.solution = solution;
            const undo = p.locator(".ct-actions button").first();
            const state = async () =>
              grid
                ? +(await board
                    .locator("[data-pos=true]")
                    .getAttribute("data-square"))
                : +(await p.locator(".sq19-slide input").inputValue()) - 1;
            const trace = async (steps, cancel = false, samples = 4) => {
              await board.evaluate((el) =>
                el.scrollIntoView({ block: "center", behavior: "instant" }),
              );
              const pts = await board
                .locator(grid ? "button" : "span")
                .evaluateAll((items) =>
                  items.map((el) => {
                    let b = el.getBoundingClientRect();
                    return [b.x + b.width / 2, b.y + b.height / 2];
                  }),
                );
              let [x, y] = pts[steps[0]];
              if (touch)
                await t.send("Input.dispatchTouchEvent", {
                  type: "touchStart",
                  touchPoints: [{ x, y }],
                });
              else {
                await p.mouse.move(x, y);
                await p.mouse.down();
              }
              for (const step of steps.slice(1)) {
                const [u, v] = pts[step];
                if (touch) {
                  for (let i = 1; i <= samples; i++)
                    await t.send("Input.dispatchTouchEvent", {
                      type: "touchMove",
                      touchPoints: [
                        {
                          x: x + ((u - x) * i) / samples,
                          y: y + ((v - y) * i) / samples,
                        },
                      ],
                    });
                } else await p.mouse.move(u, v, { steps: samples });
                x = u;
                y = v;
              }
              if (touch)
                await t.send("Input.dispatchTouchEvent", {
                  type: cancel ? "touchCancel" : "touchEnd",
                  touchPoints: [],
                });
              else {
                if (cancel) {
                  await board.evaluate((el) => el.releasePointerCapture(1));
                  await p.mouse.move(x + 1, y + 1);
                }
                await p.mouse.up();
              }
              await p.waitForTimeout(70);
            };
            await trace([0, 1], true);
            assert.equal(await state(), 0, "cancel");
            assert(await undo.isDisabled(), "cancel undo");
            row.cancel = true;
            // A single movement crosses a cell without a pointermove over it.
            await trace([0, 2], false, 1);
            assert.equal(await state(), 2, "fast gesture");
            if (grid)
              assert.equal(
                await board.locator("[data-visited=true]").count(),
                3,
                "intermediate cell",
              );
            row.fast = true;
            await undo.click();
            assert.equal(await state(), 0, "undo");
            assert(await undo.isDisabled(), "undo enabled");
            row.undo = true;
            if (grid) {
              await trace([0, 2, 0], false, 1);
              assert.equal(await state(), 0, "retrace");
              assert(await undo.isDisabled(), "retrace created a move");
              row.retrace = true;
            }
            await trace(solution.steps);
            assert.equal(await state(), solution.steps.at(-1), "solution pos");
            assert.equal(
              parseInt(
                await p
                  .locator(
                    grid ? ".vo-readout strong" : ".sq19-stat b:last-child",
                  )
                  .last()
                  .innerText(),
              ),
              solution.sum,
              "solution score",
            );
            await p.locator(".ct-go").click();
            await p.locator(".ct-verdict[data-right=true]").waitFor();
            row.correct = true;
          } catch (e) {
            row.error = e.message.slice(0, 220);
            console.log(row);
          }
          rows.push(row);
          fs.writeFileSync(".astro/arena-paths.json", JSON.stringify(rows));
        }
      await c.close();
    }
    if (rows.some((r) => !r.correct)) process.exitCode = 1;
    console.log("PASS", rows.filter((r) => r.correct).length, "/", rows.length);
  } finally {
    await browser.close();
    server.close();
  }
});
