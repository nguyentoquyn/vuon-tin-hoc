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
    const origin = "http://127.0.0.1:" + server.address().port;
    for (const width of [360, 820, 1440]) {
      const c = await browser.newContext({
        viewport: { width, height: 850 },
        reducedMotion: "reduce",
      });
      const p = await c.newPage();
      p.setDefaultTimeout(5000);
      const key = (k) => p.keyboard.press(k);
      const focus = (sel) =>
        p.waitForFunction((sel) => document.activeElement.matches(sel), sel);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(origin);
      await key("Tab");
      await focus(".skip");
      await key("Enter");
      await focus("#main");
      await p.locator(".welcome-tip [data-help]").focus();
      await key("Enter");
      await focus("#vt-guide button");
      await key("Escape");
      await focus(".welcome-tip [data-help]");
      await key("Tab");
      await key("Enter");
      await focus(".j-home");
      await p.reload();
      assert(await p.locator(".welcome-tip").isHidden());
      await p.locator(".quick-launch").focus();
      await key("Control+k");
      await focus("#quick-search input");
      await key("Escape");
      await focus(".quick-launch");
      await p.goto(origin + "/thu-vien/");
      await p.waitForFunction(
        () => !document.querySelector("astro-island[ssr][client=load]"),
      );
      await p.waitForSelector(".catalog-field input[name=q]");
      await p.waitForFunction(() =>
        document.querySelector("#catalog-options select:enabled"),
      );
      await key("/");
      await focus("input[name=q]");
      await p.keyboard.type("tim kiem");
      await p.waitForTimeout(350);
      await key("Enter");
      await focus("h2 a");
      await p.goto(origin + "/mo-phong/bfs/");
      await p.waitForFunction(
        () => !document.querySelector("astro-island[ssr]"),
      );
      await p.locator(".advanced-lab").focus();
      await key("ArrowRight");
      await p.waitForFunction(
        () => document.querySelector(".vt-track input").value === "1",
      );
      await p.locator(".vt-more summary").focus();
      await key("Enter");
      await key("Tab");
      await key("Escape");
      await focus(".vt-more summary");
      await p.goto(origin + "/game/arcade/?khu=thi&may=balo&man=1");
      await p.locator(".ct-skip").first().focus();
      await key("Enter");
      await focus(".ct-go");
      await key("Enter");
      await focus(".ct-verdict");
      assert.deepEqual(errors, []);
      console.log(width, "PASS");
      await c.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
});
