// Only excerpt a complete, short, flat list. Tables, code blocks and nested
// instructions belong on the full sheet. Render text through Astro escaping.
export function sheetPreview(body:string){
  const first = body.replace(/\r/g,"").split(/^## /m)[1];
  if(!first)return;
  const [heading,...lines]=first.trim().split("\n");
  const rows=lines.join("\n").trim().split(/\n\s*\n/)[0].split("\n");
  if(!heading||rows.length>6||rows.join("").length>720||
    rows.some(line=>!line.startsWith("- ")||/\[[^\]]*\]\(|<\w+>|\$\$|\*\*\*/.test(line)))return;
  return {
    heading,
    rows:rows.map(row=>row.slice(2).split(/(`[^`]+`|\*\*[^*]+\*\*)/g))
  };
}
