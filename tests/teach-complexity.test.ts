import test from "node:test";
import assert from "node:assert/strict";
import {complexityChecks} from "../src/lib/teachComplexity.ts";

const states=(ref:string,reply:string)=>complexityChecks(ref,reply).map(c=>c.state);
test("Đối chiếu chi phí sắp xếp, đồ thị và quy hoạch động",()=>{
  for(const [a,b] of [
    ["n log n","n*log₂(n)"],["n²","2n*n+n+5"],["n W","W × n"],["V+E","E + V"],
    ["(V+E) log V","V log V+E log V"],["1","8"],["log n","log2(n)"],["n^3","n³"],
    ["n log n + n²","n^2"],["n + log n","n"],["sqrt(n) * sqrt(n)","n"]
  ]) assert.deepEqual(states("O("+a+")","O("+b+")"),["matched"],a);
  for(const [a,b] of [["n","n²"],["n log n","n"],["V+E","V*E"],["1","n"],["2^n","n^2"]])
    assert.deepEqual(states("O("+a+")","O("+b+")"),["conflict"],a);
});

test("Phân biệt thời gian với bộ nhớ dù đảo thứ tự và đổi cách ghi",()=>{
  const ref="Thuật toán dùng O(nW) thời gian và O(W) bộ nhớ.";
  assert.deepEqual(states(ref,"Bộ nhớ: O(W), thời gian: O(W*n)"),["matched","matched"]);
  assert.deepEqual(states(ref,"Thời gian là O(nW)"),["matched","missing"]);
  assert.deepEqual(states(ref,"O(nW)"),["uncertain"]);
  assert.deepEqual(states("Thời gian O(n), bộ nhớ O(1)","O(1) thời gian và O(n) bộ nhớ"),["conflict","conflict"]);
});

test("Không tự suy diễn biến, cú pháp lạ, nhiều giai đoạn hay phủ định",()=>{
  assert.deepEqual(states("Chọn đỉnh mới","O(n)"),[]);
  assert.deepEqual(states("O(n)","Không biết"),["missing"]);
  for(const s of ["O(m)","O(f(n))","O(n","O(n) hoặc O(n²)","không phải O(n)","O("+"(".repeat(1000)+"n)"])
    assert.deepEqual(states("O(n)",s),["uncertain"],s);
});
