---
title: "Dựng hoán vị có đúng k nghịch thế"
summary: "Chia k theo số nghịch thế do phần tử lớn nhất tạo ra và kiểm tra cận k≤n(n−1)/2 trước khi dựng."
grades: [11]
topic: "Kiến tạo hoán vị HSG"
keywords: ["lớp 11", "HSG", "hoán vị", "nghịch thế"]
---

## Mục tiêu
Kiểm tra tính khả thi và dựng một hoán vị của 1..n có đúng k cặp i<j, p_i>p_j.

## Cận và thuật toán
Hoán vị giảm dần có n(n-1)/2 nghịch thế, là số cặp vị trí; hoán vị tăng dần có 0. Vì vậy cần 0<=k<=n(n-1)/2. Dựng đệ quy: với n hiện tại, chọn r=min(k,n-1), dựng hoán vị của 1..n-1 có k-r nghịch thế, rồi chèn n vào vị trí n-r (đánh số từ 1). Có đúng r phần tử nhỏ hơn n nằm bên phải nó, nên phép chèn tạo đúng r nghịch thế mới. Vì k khả thi, phần k-r nằm trong cận tối đa của n-1 phần tử.

## Ví dụ có lời giải
Với n=3,k=2: r=2, còn bài n=2,k=0 cho hoán vị 1,2. Chèn 3 vào vị trí 1 được 3,1,2. Hai nghịch thế là (3,1),(3,2). Hoán vị 2,3,1 cũng có đúng hai nghịch thế: (2,1),(3,1).

## Bài tập và lời giải
1. Dựng n=4,k=5 bằng quy tắc. Lời giải: ở n=4 chọn r=3, cần n=3,k=2; ở n=3 chọn r=2, cần n=2,k=0. Bắt đầu 1,2, chèn 3 đầu rồi chèn 4 đầu, được 4,3,1,2; số nghịch thế là 3+2=5.
2. n=4,k=7 có thể không? Lời giải: không; tối đa 4*3/2=6 nghịch thế.

Xem [cheatsheet](/cheatsheet/hsg11-xay-dung-hoan-vi-k-nghich-the/).
