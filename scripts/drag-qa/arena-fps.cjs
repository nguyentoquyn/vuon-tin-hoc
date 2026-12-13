const { chromium } = require("playwright-core"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const dist = path.resolve(process.env.GAME_QA_DIST || "dist");
const server = http.createServer((req, res) => {
  let file = path.resolve(dist, "." + decodeURI(req.url.split("?")[0]));
  if (file !== dist && !file.startsWith(dist + path.sep)) return res.end();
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
  try {
    const assert = require("node:assert/strict");
    const all = require("./arena-scenes.json");
    assert.equal(new Set(all.map(([id, l]) => id + l)).size, 338);
    const [mode = "all", name = "arena-fps", ...subset] = process.argv.slice(2);
    assert(/^[\w-]+$/.test(name));
    const sample = all.filter(
      (r, i) =>
        i % 17 === 0 ||
        (r[0] === "luoi" && r[1] === 1) ||
        (r[0] === "cua-so" && r[1] === 1),
    );
    const jobs =
      mode === "sample"
        ? sample
        : mode === "repeat" || mode === "touch"
          ? all.filter(([id, l]) => subset.includes(id + "-" + l))
          : all;
    assert(jobs.length, "No matching levels");
    let warmup = true;
    const c = await browser.newContext({
      viewport: { width: 360, height: 800 },
      isMobile: true,
      hasTouch: true,
    });
    const p = await c.newPage(),
      t = await c.newCDPSession(p);
    p.setDefaultTimeout(6000);
    const rows = [];
    for (const [id, level, ...path] of [jobs[0], ...jobs]) {
      const row = { id, level };
      try {
        await t.send("Emulation.setCPUThrottlingRate", { rate: 1 });
        const pageResponse = await p.goto(
          "http://127.0.0.1:" +
            server.address().port +
            "/game/arcade/?khu=thi&may=" +
            id +
            "&man=" +
            level,
        );
        assert(pageResponse?.ok(), "Missing arcade build");
        await p.waitForFunction(() => document.querySelector(".ct-bench"));
        const [x, y, u, v] = await p.evaluate(
          async ({ id, path }) => {
            await document.fonts.ready;
            const root = document.querySelector(
              id === "luoi"
                ? ".vo-grid"
                : id === "cua-so"
                  ? ".sq19-bars"
                  : path.length
                    ? ".vt-cable"
                    : ".ct-move",
            );
            root.scrollIntoView({ block: "center", behavior: "instant" });
            const pts = (sel) =>
              Array.from(root.querySelectorAll(sel), (el) => {
                const b = el.getBoundingClientRect(),
                  x = b.x + b.width / 2,
                  y = b.y + b.height / 2;
                return el.contains(document.elementFromPoint(x, y))
                  ? [x, y]
                  : null;
              }).filter(Boolean);
            let frames = [];
            // Preserve a separate record of intervals completed before the first touch.
            window.preTouch = [];
            root.addEventListener(
              "pointerdown",
              () => {
                window.preTouch = frames
                  .slice(1)
                  .map((v, i) => Math.round((v - frames[i]) * 10) / 10);
                frames = frames.slice(-1);
              },
              { once: true, capture: true },
            );
            function tick(time) {
              frames.push(time);
              requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            window.phase = () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => {
                  const gaps = frames.slice(1).map((v, i) => v - frames[i]);
                  frames = frames.slice(-1);
                  resolve(gaps.map((v) => Math.round(v * 10) / 10));
                }),
              );
            if (path.length) {
              const near = (sel, x, y) =>
                pts(sel).sort(
                  (a, b) =>
                    Math.hypot(a[0] - x, a[1] - y) -
                    Math.hypot(b[0] - x, b[1] - y),
                )[0];
              return [
                ...near("[data-pin]:not(:disabled)", path[0], path[1]),
                ...near("[data-dock]", path[2], path[3]),
              ];
            }
            if (id === "luoi" || id === "cua-so") {
              const cells = pts(id === "luoi" ? "button" : "span");
              return [...cells[0], ...cells[2]];
            }
            return [
              ...pts("button:enabled:not([aria-disabled=true])")[0],
              ...pts(".ct-move-tray")[0],
            ];
          },
          { id, path },
        );
        await t.send("Emulation.setCPUThrottlingRate", { rate: 4 });
        await p.evaluate(() => window.phase());
        for (let i = 0; i <= 12; i++)
          await t.send("Input.dispatchTouchEvent", {
            type: i ? "touchMove" : "touchStart",
            touchPoints: [
              { x: x + ((u - x) * i) / 12, y: y + ((v - y) * i) / 12 },
            ],
          });
        row.drag = await p.evaluate(() => window.phase());
        row.preTouch = await p.evaluate(() => window.preTouch);
        if (mode !== "touch") row.drag = [...row.preTouch,...row.drag];
        await t.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
        await p.waitForTimeout(245);
        row.drop = await p.evaluate(() => window.phase());
        assert(
          await p.locator(".ct-actions button").first().isEnabled(),
          "no move",
        );
        await p.evaluate(async () => {
          const button = document.querySelector(".ct-go");
          button.scrollIntoView({ block: "center", behavior: "instant" });
          await window.phase();
          button.click();
        });
        await p.waitForTimeout(260);
        row.feedback = await p.evaluate(() => window.phase());
        assert(await p.locator(".ct-verdict p").count(), "no verdict");
        for (const k of ["drag", "drop", "feedback"])
          assert(row[k].length >= 2, "too few frames");
      } catch (e) {
        row.error = e.message.slice(0, 150);
        console.log(id, level, row.error);
      }
      if (warmup) {
        warmup = false;
        continue;
      }
      rows.push(row);
      if (rows.length % 15 === 0) console.log(rows.length);
      fs.writeFileSync(".astro/" + name + ".json", JSON.stringify(rows));
    }
    console.log("PASS", rows.filter((r) => !r.error).length, "/", rows.length);
    if (rows.some((r) => r.error)) process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
});
