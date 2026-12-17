import {test} from "node:test";
import assert from "node:assert/strict";
import {smartSearch,prepareRows} from "../src/lib/smartSearch.ts";
import {tools} from "../src/lib/searchTools.ts";

const index=prepareRows([...tools,
  ["/dp/","Quy hoạch động","Bài học","10, 11","quy hoạch động"],
  ["/bad/","WordPress","Bài học","10","wordpress"],
  ["/binary/","Tìm kiếm nhị phân","Mô phỏng","11","Tìm kiếm nhị phân"],
  ["/code/","Python cơ bản","Bài học","10","python"],
  ["/cpp/","Bài tập C++","Bài học","11","C++"],
]);
test("Từ đồng nghĩa có ranh giới, tôn trọng lớp và định dạng",()=>{
  for(const q of ["DP","QHĐ","dynamic programming"])assert.deepEqual(smartSearch(index,q).hits.map(r=>r[0]),["/dp/"]);
  assert.equal(smartSearch(index,"xem mô phỏng binary search lớp 11").hits[0][0],"/binary/");
  assert.equal(smartSearch(index,"mô phỏng binary search lớp 10").hits.length,0);
  assert.equal(smartSearch(index,"cpp").hits[0][0],"/cpp/");
});
test("Lỗi gõ và ưu tiên thao tác",()=>{
  for(const q of ["pyhton","pyton","pythonn"])assert.match(smartSearch(index,q).hint,/Python/);
  assert.equal(smartSearch(index,"binary serach").hits[0][0],"/binary/");
  assert.equal(smartSearch(index,"chạy Python").hits[0][0],"/san-choi-python/");
  assert.equal(smartSearch(index,"sao lưu").hits[0][0],"/goc-hoc-tap/");
  assert.equal(smartSearch(index,"xyzzyyyy").hits.length,0);
});
test("Ưu tiên chủ đề gốc, nêu nguồn khớp theo từng đường dẫn",()=>{
  const rows=prepareRows([
    ["/bai-hoc/tim-kiem-nang-cao/","Tìm kiếm sâu","Bài học","12",""],
    ["/bai-hoc/tim-kiem/","Tìm kiếm tuần tự và tìm kiếm nhị phân","Bài học","7",""],
    ["/bai-hoc/do-thi/","Duyệt theo chiều rộng","Bài học","11",""],
    ["/bai-hoc/luoi/","Đường đi trên lưới","Bài học","11","BFS"],
  ]);
  const exact=smartSearch(rows,"tim kiem");
  assert.equal(exact.hits[0][0],"/bai-hoc/tim-kiem/");
  assert.equal(exact.reasons.get(exact.hits[0][0]),"Khớp tiêu đề");
  const alias=smartSearch(rows,"BFS",new Set(["/bai-hoc/luoi/"]));
  assert.equal(alias.hits[0][0],"/bai-hoc/do-thi/");
  assert.match(alias.reasons.get("/bai-hoc/do-thi/")!,/duyệt theo chiều rộng/);
  assert.equal(alias.reasons.get("/bai-hoc/luoi/"),"Khớp từ khóa");
  assert.equal(smartSearch(rows,"BFS lớp 7").reasons.size,0);
});
