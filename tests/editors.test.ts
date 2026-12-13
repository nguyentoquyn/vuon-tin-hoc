import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "vite";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";

test("Mọi bàn kéo thả có mô phỏng tương ứng và hiển thị được các mẫu",async()=>{
  const server=await createServer({configFile:false,appType:"custom",server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}});
  try {
    const {editors}=await server.ssrLoadModule("/src/components/lab/editors.ts");
    const {advancedBySlug}=await server.ssrLoadModule("/src/lib/advanced.ts");
    assert.ok(advancedBySlug.size>=175);
    for(const [id,lab] of advancedBySlug){
      assert.equal(editors.has(id),lab.category!=="sort",id);
    }
    for(const [slug,Editor] of editors){
      const lab=advancedBySlug.get(slug);
      assert.ok(lab,slug);
      for(const {input} of lab.examples){
        const markup=renderToStaticMarkup(createElement(Editor,{input,slug,apply:()=>assert.fail(slug)}));
        assert.match(markup,/<(button|input)\b/,slug);
        assert.doesNotMatch(markup,/\bNaN\b/,slug);
      }
    }
  } finally {await server.close()}
});
