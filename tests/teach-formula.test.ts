import assert from "node:assert/strict";
import test from "node:test";
import {formulaChecks} from "../src/lib/teachFormula.ts";

const sum="S = n*(n+1)/2. Thời gian O(1).";
const prefix="P[r] - P[l-1]. Thời gian O(1).";
test("Tổng cấp số cộng nhận biến đổi quen thuộc và giữ dấu",()=>{
  for(const answer of ["n(n+1)/2","S = (n²+n)/2. Thời gian O(1).","Tổng là (n + 1) × n / 2."])
    assert.equal(formulaChecks(sum,answer)[0].state,"matched");
  for(const answer of ["n(n−1)/2","n*(n+1)"])
    assert.equal(formulaChecks(sum,answer)[0].state,"conflict");
});

test("Tổng tiền tố phân biệt mốc đoạn và công thức xây dựng",()=>{
  assert.equal(formulaChecks(prefix,"pref[r]-pref[l-1]")[0].state,"matched");
  assert.equal(formulaChecks(prefix,"S[r]-S[l]")[0].state,"conflict");
  assert.equal(formulaChecks("P[i]=P[i-1]+a[i]","s[i]=a[i]+s[i-1]")[0].state,"matched");
});

test("DP kiểm tra riêng khởi tạo, cộng đổi chỗ và lựa chọn min/max",()=>{
  const dp="dp[0]=1; dp[i]=dp[i-1]+dp[i-2]";
  assert.deepEqual(formulaChecks(dp,"dp[i] = dp[i−2] + dp[i−1]").map(c=>c.state),["missing","matched"]);
  assert.deepEqual(formulaChecks(dp,"dp[0]=0").map(c=>c.state),["conflict","missing"]);
  const lcs="dp[i][j]=max(dp[i-1][j],dp[i][j-1])";
  assert.equal(formulaChecks(lcs,"dp[i][j]=max(dp[i][j-1],dp[i-1][j])")[0].state,"matched");
  assert.equal(formulaChecks(lcs,lcs.replace("max","min"))[0].state,"conflict");
});

test("Không tự chấm biểu thức mơ hồ hay thực thi nội dung bản nháp",()=>{
  for(const s of ["Không phải n(n+1)/2","n(n+1)/2.3","n(n+1)/2 + 1","n(n+1)/2; n(n-1)/2"])
    assert.equal(formulaChecks(sum,s)[0].state,"uncertain");
  assert.deepEqual(formulaChecks("Độ phức tạp O(n²).","n*n"),[]);
  assert.deepEqual(formulaChecks("dp[i]=1; dp[i]=2","dp[i]=1"),[]);
  assert.deepEqual(formulaChecks(sum,"(".repeat(2001)),[]);
});
