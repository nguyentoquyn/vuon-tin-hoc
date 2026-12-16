// Explicitly target the Vườn Tin Học staging site. Never fall back to an anonymous upload.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const id = "412ec9db-c354-47e1-a339-4b660755f761";
const hostname = "eclectic-jelly-5ccf8e.netlify.app";
const read = file => readFileSync(file,"utf8");
assert(!process.env.SITE_URL && !existsSync("dist/sitemap.xml"),"Staging cần bản build không có SITE_URL");
assert.match(read("dist/index.html"), /name="robots" content="noindex/);
const headers = read("dist/_headers").replaceAll("\r","");
assert(headers.includes("Content-Security-Policy: default-src 'self'") && headers.includes("frame-ancestors 'self'"));
for (const prefix of ["/","/game/"]) {
  assert(headers.includes("\n"+prefix+"manifest.webmanifest\n  Content-Type: application/manifest+json\n"));
}
if (process.argv.includes("--check-only")) {
  console.log("Staging build OK");
  process.exit(0);
}
const cli = process.env.NETLIFY_CLI_PATH;
const run = (...args) => execFileSync(process.execPath, cli ? [cli,...args] : [
  process.env.npm_execpath, "exec","--yes","--package=netlify-cli@27.29.0","--","netlify",...args
], { encoding:"utf8", stdio:["ignore","pipe","inherit"], env:{...process.env,CI:"true",NETLIFY_TELEMETRY_DISABLED:"1"} });
const site = JSON.parse(run("api","getSite","--data",JSON.stringify({site_id:id})));
assert.equal(site.id,id);
assert.equal(site.name + ".netlify.app",hostname);
assert(!site.custom_domain,"Staging đã có tên miền riêng. Kiểm tra lại đích trước khi phát hành.");
const result = JSON.parse(run("deploy","--no-build","--dir","dist","--site",id,"--prod","--json","--timeout","900"));
assert.equal(result.site_id,id);
console.log("Staging", "https://"+hostname, "Deploy", result.deploy_id);
