const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");

// An isolated context per scope prevents a previously active worker masking
// registration failures or stale manifests from a different deployment.
async function probe(browser, origin, scope) {
  const context = await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const issues = [];
  try {
    const page = await context.newPage();
    page.on("pageerror", error => issues.push(error.message));
    page.on("console", msg => {
      if (msg.type() === "error" && /content security policy/i.test(msg.text()))
        issues.push(msg.text().slice(0,160));
    });
    await page.addInitScript(() => {
      window.__cspViolations = [];
      document.addEventListener("securitypolicyviolation", event => {
        window.__cspViolations.push(event.effectiveDirective + " " + event.blockedURI);
      });
    });
    const url = origin + scope;
    const res = await page.goto(url,{timeout:60000});
    assert.equal(res.status(),200);
    assert.equal(page.url(),url);
    if (!res.headers()["content-security-policy"]) issues.push("Thiếu HTTP CSP");
    const manifest = await page.locator('link[rel="manifest"]').evaluate(el => el.href);
    assert.equal(manifest,url+"manifest.webmanifest");
    const result = await page.evaluate(async manifest => {
      const response = await fetch(manifest,{cache:"no-store",redirect:"error"});
      if (!response.ok) throw Error("Manifest HTTP " + response.status);
      const data = await response.json();
      const icons = [...data.icons, ...(data.shortcuts ?? []).flatMap(s => s.icons ?? [])];
      await Promise.all(icons.map(async icon => {
        const src = new URL(icon.src,manifest);
        if (src.origin !== location.origin) throw Error("Icon khác nguồn");
        const res = await fetch(src,{redirect:"error"});
        const blob = await res.blob();
        if (!res.ok || blob.type !== icon.type) throw Error("Sai MIME " + src.pathname);
        const img = new Image();
        img.src = URL.createObjectURL(blob);
        try {
          await img.decode();
          const actual = img.naturalWidth+"x"+img.naturalHeight;
          if (icon.sizes !== "any" && !icon.sizes.split(" ").includes(actual))
            throw Error(src.pathname+" sai kích thước "+actual);
        } finally { URL.revokeObjectURL(img.src); }
      }));
      return {data,count:icons.length,mime:response.headers.get("content-type")?.split(";")[0].trim()};
    },manifest);
    const {data,count,mime} = result;
    if (!["application/manifest+json","application/json"].includes(mime)) issues.push("Manifest MIME " + mime);
    for (const field of ["id","scope","start_url"]) assert.equal(data[field],scope,field);
    assert.equal(data.display,"standalone");
    for (const size of ["192x192","512x512"])
      assert(data.icons.some(i => i.sizes === size && (i.purpose ?? "any").includes("any")),size);
    assert(data.icons.some(i => i.purpose?.includes("maskable")));
    await page.waitForFunction(async url => {
      const reg = await navigator.serviceWorker.getRegistration(url);
      return reg?.scope === url && reg.active?.state === "activated" &&
        reg.active.scriptURL === url+"sw.js" && navigator.serviceWorker.controller?.scriptURL === reg.active.scriptURL;
    },url,{timeout:60000,polling:300});
    issues.push(...await page.evaluate(() => window.__cspViolations));
    console.log(scope, data.short_name, count, "icons decoded, worker controlling page");
    assert.deepEqual(issues,[]);
  } finally {await context.close();}
}

async function main() {
  const {siteOrigin} = await import("../site-origin.mjs");
  const origin = siteOrigin(process.argv[2] || process.env.STAGING_URL);
  assert(origin,"Cần URL staging HTTPS");
  const browser = await chromium.launch({channel:"chrome",headless:true});
  try {
    for (const scope of ["/","/game/"]) {
      try {await probe(browser,origin,scope); console.log("PASS",scope);}
      catch (error) {console.error("FAIL",scope,error.message); process.exitCode=1;}
    }
  } finally {await browser.close();}
}
module.exports = probe;
if (require.main === module) main().catch(e => {console.error(e);process.exitCode=1;});
