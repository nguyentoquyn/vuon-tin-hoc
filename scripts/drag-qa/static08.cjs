const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const types = {
  html:"text/html; charset=utf-8", css:"text/css", mjs:"text/javascript", js:"text/javascript",
  json:"application/json", wasm:"application/wasm", webmanifest:"application/manifest+json",
  svg:"image/svg+xml", webp:"image/webp", png:"image/png", woff2:"font/woff2",
  txt:"text/plain", xml:"application/xml", zip:"application/zip"
};

module.exports = function host() {
  let root, rules;
  function select(folder) {
    const next = fs.readFileSync(path.join(folder,"_headers"),"utf8").trim().split(/\r?\n(?=\/)/).map(block => {
      const [route,...lines] = block.split(/\r?\n/);
      return [route,lines.map(line => line.trim().split(/: (.*)/, 2))];
    });
    root = path.resolve(folder);
    rules = next;
  }
  select("dist");
  const server = http.createServer((req,res) => {
    const route = new URL(req.url, "http://localhost").pathname;
    for (const [pattern, headers] of rules) {
      if (pattern.endsWith("*") ? route.startsWith(pattern.slice(0,-1)) : route === pattern)
        for (const [key,value] of headers) res.setHeader(key,value);
    }
    let file = path.resolve(root, "." + route + (route.endsWith("/") ? "index.html" : ""));
    if (!file.startsWith(root + path.sep) || route === "/_headers" || !fs.statSync(file,{throwIfNoEntry:false})?.isFile()) {
      res.statusCode = 404;
      file = path.join(root,"404.html");
      res.setHeader("Cache-Control","no-store");
    }
    res.setHeader("Content-Type",types[path.extname(file).slice(1)] || "application/octet-stream");
    fs.createReadStream(file).on("error", () => res.destroy()).pipe(res);
  });
  return Object.assign(server,{select});
};
