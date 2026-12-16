import type {Piece} from "./folioStore.ts";

const labels:Record<Piece["kind"],string>={
  python:"Python", web:"Web", sql:"SQL", logic:"Mạch logic", data:"Dữ liệu", other:"Sáng tạo"
};

// Keep even HTML projects and filenames in text nodes. All IDs and links
// use the order in this export, never the learner's private storage keys.
function escapeText(value:string){
  return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&#39;");
}

const css=`
*{box-sizing:border-box}
:root{color-scheme:dark;--ink:#f3f4f6;--muted:#bec9d0;--ground:#090a0c;--paper:#15181d;--well:#0c1116;--edge:#37414b;--mint:#9ee8cf}
body{margin:0;background:var(--ground);color:var(--ink);font:17px/1.58 system-ui,sans-serif;overflow-wrap:anywhere}
main{max-width:60rem;margin:auto;padding:clamp(14px,4vw,40px)}
header,article{padding:clamp(16px,4vw,36px);border:1px solid var(--edge);border-radius:24px;background:var(--paper);margin:0 0 22px}
header{background:radial-gradient(ellipse at top right,#215048,transparent 70%),var(--paper)}
strong,.tag,a{color:var(--mint)}
.brand,.meta,footer{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.brand,.tag{font-weight:800}
svg{width:40px;height:40px}
h1,h2{line-height:1.18;letter-spacing:-.035em;text-wrap:balance}
h1{font-size:clamp(2rem,6vw,3.8rem);margin:26px 0 14px}
h2{font-size:clamp(1.45rem,4vw,2.1rem);margin:14px 0}
p{white-space:pre-wrap}
.meta,footer{font-size:.94rem;color:var(--muted)}
.tag{background:var(--well);border-radius:12px;padding:4px 12px}
nav{display:grid;gap:6px;margin:0 0 24px}
nav a{display:flex;align-items:center;gap:14px;text-decoration:none;font-weight:650;min-height:44px;border-bottom:1px solid var(--edge);padding:9px}
nav a span{color:var(--muted);font:700 1rem monospace}
nav a:hover,summary:hover{background:var(--well);color:var(--mint)}
summary{cursor:pointer;font-weight:700;min-height:44px;padding:10px 4px}
details{border-top:1px solid var(--edge)}
pre{margin:4px 0 16px;padding:16px;border-radius:16px;background:var(--well);color:#d5ffe7;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:4;font:15px/1.6 ui-monospace,monospace}
article:target{border-color:var(--mint)}
a:focus-visible,summary:focus-visible{outline:3px solid #ffd292;outline-offset:3px}
footer{justify-content:space-between}
@media print{
  :root{color-scheme:light;--ground:white;--paper:white;--ink:black;--muted:#333;--mint:#134436;--well:#fafafa;--edge:#aaa}
  body{font-size:11pt}main{padding:0}
  nav,footer a{display:none}
  header,article{background:white;border:none;padding:0}
  header,h2,summary,.meta{break-after:avoid}
  pre{font-size:9pt;color:black;padding:6pt;border:1px solid #ccc}
  details::details-content{display:block;content-visibility:visible}
}
`;

export function renderFolio(title:string,items:Piece[]):string {
  const heading=escapeText(title.trim()||"Hồ sơ sản phẩm");
  const count=items.reduce((sum,p)=>sum+p.files.length,0);
  const number=(i:number)=>String(i+1).padStart(2,"0");
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${heading} · Vườn Tin Học</title><style>${css}</style></head>
<body><main id="top">
<header>
<div class="brand"><svg viewBox="0 0 40 40" aria-hidden="true">
<rect y="10" width="40" height="29" rx="10" fill="#ffd292"/>
<rect x="5" y="15" width="30" height="18" rx="7" fill="#111c28"/>
<path d="M20 11Q10 11 10 1Q20 1 20 10Q20 1 30 1Q30 11 20 11" fill="#9ee8cf"/>
<path d="M13 20v4m14-4v4m-10 3q3 3 6 0" stroke="#9ee8cf" stroke-width="2" stroke-linecap="round" fill="none"/>
</svg>Vườn Tin Học</div>
<h1>${heading}</h1>
<div class="meta">${items.length} sản phẩm · ${count} tệp · Bản trình bày ngoại tuyến</div>
</header>
<nav aria-label="Mục lục">${items.map((p,i)=>`<a href="#p${i}"><span>${number(i)}</span>${escapeText(p.title)}</a>`).join("")}</nav>
${items.map((p,i)=>`<article id="p${i}">
<div class="meta"><span class="tag">${escapeText(labels[p.kind])}</span> Sản phẩm ${number(i)}</div>
<h2>${escapeText(p.title)}</h2>
${p.note.trim()?`<p>${escapeText(p.note)}</p>`:""}
${p.files.map(f=>`<details open><summary>${escapeText(f.name)}</summary><pre><code>${escapeText(f.text)}</code></pre></details>`).join("")}
</article>`).join("")}
<footer><strong>Vườn Tin Học</strong><a href="#top">Về đầu trang ↑</a></footer>
</main></body></html>`;
}

export function exportFolio(title:string,items:Piece[]):void {
  const blob=new Blob([renderFolio(title,items)],{type:"text/html;charset=utf-8"});
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="ho-so-vuon-tin-hoc.html";
  document.body.append(link);
  try{link.click()}
  finally{
    link.remove();
    window.setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
}
