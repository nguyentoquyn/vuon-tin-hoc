---
title: "Tính tổng các thương lấy sàn bằng floor sum"
summary: "Rút phần nguyên và hoán đổi hai trục đếm điểm nguyên."
grades: [12]
topic: "Tính tổng các thương lấy sàn bằng floor sum"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","floor sum","lattice points"]
---

## Sau bài này

Rút phần nguyên và hoán đổi hai trục đếm điểm nguyên.

## Ý tưởng và điều kiện áp dụng

Đặt F(n,m,a,b)=Σ_{0≤i<n} floor((a·i+b)/m) với các tham số không âm, m>0. Tách a theo thương khi chia m, cộng thương·n(n−1)/2. Tách b, cộng thương·n. Khi a,b<m, đặt y=a·n+b; nếu y<m thì phần dư bằng 0. Nếu y≥m, biến đổi (n,b,m,a) thành (y div m,y mod m,a,m) để đếm cùng tập điểm theo trục kia. Sau mỗi lượt, môđun giảm như Euclid.

## Ví dụ có lời giải

F(4,5,3,1) có các sàn 0,0,1,2 và tổng 3. y=13 cho bài còn lại F(2,3,5,3). Tách a=5 thành 1·3+2 và b=3 thành 1·3+0, cộng 1+2=3, dư 0.

## Luyện tập

1. F(3,4,0,9) bằng bao nhiêu?
2. Khi a=0 và đã rút b về dưới m, có cần đổi môđun về 0 không?

## Đáp án

1. 6, vì mỗi vị trí có floor(9/4)=2.
2. Không. y=b<m nên dừng trước phép đổi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-floor-sum-bang-euclid/).
