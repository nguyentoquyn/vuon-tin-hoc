import assert from "node:assert/strict";
import test from "node:test";
import {knowledgeReady,nextKnowledgeNode,nodes} from "../src/lib/knowledgeNodes.ts";

test("Điểm đầu vào chỉ áp dụng cho bài lõi khi đã đủ kết quả",()=>{
  const done=new Set<string>();
  const scores=[3,0,3,3,3].map(score=>({score}));
  assert.equal(nextKnowledgeNode(done,null)?.id,"variables");
  assert.equal(nextKnowledgeNode(done,scores.slice(0,1))?.id,"variables");
  assert.equal(nextKnowledgeNode(done,scores)?.id,"conditions");
  assert.equal(knowledgeReady(nodes.find(n=>n.id==="print")!,done,scores),false);
  assert.equal(done.size,0);
});

test("Đổi đích thay đổi bài cần học, không lặp lại đích đã hoàn thành",()=>{
  const done=new Set(["variables","conditions","loops","lists"]);
  assert.equal(nextKnowledgeNode(done,null,"topo")?.id,"insert");
  assert.equal(nextKnowledgeNode(done,null,"counting")?.id,"enumerate");
  assert.equal(nextKnowledgeNode(done,null,"retired")?.id,"algorithms");
  done.add("counting");
  assert.equal(nextKnowledgeNode(done,null,"counting"),undefined);
});

test("Mọi nhánh đều tới đích và toàn bản đồ có điểm kết thúc",()=>{
  for(const goal of [...nodes.map(n=>n.id),undefined]){
    const done=new Set<string>();
    let step;
    while((step=nextKnowledgeNode(done,null,goal))){
      assert(!done.has(step.id));
      assert(step.parents.every(id=>done.has(id)));
      done.add(step.id);
    }
    if(goal)assert(done.has(goal),goal);
    else assert.equal(done.size,nodes.length);
  }
});
