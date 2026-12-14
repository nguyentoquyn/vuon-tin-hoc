import test from "node:test";
import assert from "node:assert/strict";
import {assessDraft} from "../src/lib/teachAssessment.ts";
import {drillFor} from "../src/lib/teachDrills.ts";

function drill(slug:string){
  const card={slug,title:slug,answer:"",question:""};
  const extra=drillFor(card);
  assert(extra);
  return {...card,...extra};
}
test("Đối chiếu độc lập từng ý ngay cả khi chỉ một ý sai",()=>{
  const card=drill("tong-doan-bang-mang-tien-to");
  const a=assessDraft(card,"P[r]-P[l-1]. Thời gian O(n).");
  assert.equal(a.status,"conflict");
  assert.equal(a.matched.length,1);
  assert.equal(assessDraft(card,"P[r]-P[l-1]").status,"partial");
  assert.equal(assessDraft(card,"P[r]-P[l]. Thời gian O(1).").status,"conflict");
  const b=assessDraft(drill("balo-0-1-quy-hoach-dong"),"Duyệt sức chứa tăng dần. Thời gian O(nW). Bộ nhớ O(W).");
  assert.equal(b.status,"conflict");
  assert.equal(b.matched.length,2);
});
test("Bài nâng cao có tiêu chí thực sự kiểm tra được",()=>{
  for(const slug of ["tim-kiem","tim-mot-so-thieu-bang-tong-day-lien-tiep","tong-doan-bang-mang-tien-to","balo-0-1-quy-hoach-dong","duong-di-ngan-nhat-dijkstra","duyet-do-thi-bfs-dfs","sap-xep-tron","sap-xep-chen-bang-tay","cay-fenwick-tong-tich-luy","hsg11-tham-lam-balo-phan-so"]){
    const card=drill(slug);
    const result=assessDraft(card,card.answer);
    assert.equal(result.status,"covered",slug);
    assert(result.matched.length>=2,slug);
  }
});
