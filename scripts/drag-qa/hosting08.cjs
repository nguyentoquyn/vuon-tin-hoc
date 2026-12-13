const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const server = require("./static08.cjs")();

async function main() {
  const {verify} = await import("../release-store.mjs");
  const old = process.argv[2] ? verify(process.argv[2]) : undefined;
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  const files = fs.readdirSync("dist",{recursive:true}).map(name => "/" + name.split(path.sep).join("/"));
  const wasm = files.find(name => name.endsWith(".wasm"));
  const js = files.find(name => /^\/_astro\/.*\.js$/.test(name));
  for (const [route, mime, cache] of [
    ["/","text/html"], ["/game/","text/html"], ["/sw.js","text/javascript","no-cache"],
    ["/game/sw.js","text/javascript","no-cache"], ["/pack-sizes.json","application/json","no-cache"],
    ["/game/offline-index.json","application/json","no-cache"], ["/offline-packs.json","application/json","no-cache"],
    ["/manifest.webmanifest","application/manifest+json"], [wasm,"application/wasm"], [js,"text/javascript","immutable"]
  ]) {
    assert(route);
    const res = await fetch(origin + route,{method:"HEAD"});
    assert.equal(res.status,200,route);
    assert(res.headers.get("content-type").startsWith(mime),route);
    assert.equal(res.headers.get("x-content-type-options"),"nosniff");
    assert.match(res.headers.get("content-security-policy"),/frame-ancestors 'self'/);
    if (cache) assert(res.headers.get("cache-control").includes(cache),route);
  }
  assert.equal((await fetch(origin+"/khong-ton-tai/")).status,404);
  console.log("Hosting headers, MIME, cache and 404 PASS");

  const browser = await chromium.launch({channel:"chrome"});
  try {
    for (const scope of ["/","/game/"]) await require("./pwa10.cjs")(browser,origin,scope);
    const page = await browser.newPage({viewport:{width:360,height:800}, serviceWorkers:"block"});
    page.setDefaultTimeout(12000);
    for (const route of ["/","/game/"]) {
      const fail = r => r.abort("failed");
      await page.route("**/_astro/*.css", fail);
      await page.goto(origin + route);
      const panel = page.locator("#vt-load-recovery");
      await panel.getByRole("alert").waitFor();
      assert.equal(await panel.count(),1);
      await page.unroute("**/_astro/*.css",fail);
      await Promise.all([page.waitForEvent("load"), panel.getByRole("button",{name:"Tải lại trang"}).click()]);
      assert.equal(await panel.count(),0);
      await page.locator(route === "/" ? ".quick-launch" : ".contest-door").waitFor();
      console.log(route,"CSS recovery PASS");
    }
    if (!old) return;
    const p = await browser.newPage();
    p.setDefaultTimeout(20000);
    const errors = [];
    p.on("pageerror",e => errors.push(e.message));
    const read = (root,file) => fs.readFileSync(path.join(root,file),"utf8");
    assert.notEqual(read(old,"sw.js"),read("dist","sw.js"),"Use a different previous build");
    for (const folder of [old,"dist",old]) {
      server.select(folder);
      const version = JSON.parse(read(folder,"sw.js").split("\n")[0].slice("const manifest = ".length,-1)).version;
      const response = await p.goto(origin + "/");
      assert.equal(await response.text(),read(folder,"index.html"));
      await p.evaluate(async () => {
        const reg = await navigator.serviceWorker.ready;
        await reg.update();
      });
      // Close the controlled page so a waiting worker can become active.
      await p.goto("about:blank");
      await p.goto(origin+"/thu-vien/");
      await p.waitForFunction(async name => {
        const reg = await navigator.serviceWorker.ready;
        return !reg.installing && !reg.waiting && (await caches.keys()).includes(name);
      }, "vt-shell-"+version);
      await p.locator("#catalog-options select:enabled").first().waitFor({state:"attached"});
      assert.equal(await p.locator("#vt-load-recovery").count(),0);
      console.log("Active shell",version);
    }
    assert.deepEqual(errors,[]);
    console.log("Rollback PASS");
  } finally { await browser.close(); }
}
main().catch(e => {console.error(e);process.exitCode=1}).finally(()=>server.close());

