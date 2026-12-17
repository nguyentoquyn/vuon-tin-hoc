---
title: "Đếm cách lát bảng 2 × n bằng domino"
summary: "Đếm cách lát bảng 2×n bằng domino dọc hoặc ngang."
grades: [11]
topic: "Quy hoạch động tổ hợp"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Đếm cách lát bảng 2×n bằng domino dọc hoặc ngang.

## Bài toán và giả định
Bảng có 2 hàng và n cột; mỗi domino phủ hai ô cạnh nhau. f[n] là số cách lát bảng 2×n; hai cách khác vị trí domino tính riêng.

## Thiết kế
Xét cột trái nhất chưa phủ. Đặt một domino dọc thì còn bảng 2×(n−1). Nếu đặt ngang ở hàng trên, ô dưới cột đó cũng phải ghép ngang, nên còn bảng 2×(n−2). f[n]=f[n−1]+f[n−2], f[0]=f[1]=1.

## Ví dụ từng bước
f[2]=2: hai domino dọc hoặc hai domino ngang. f[3]=3 và f[4]=5. Với n=4, nhánh dọc đầu có f[3]=3 cách; nhánh hai ngang đầu có f[2]=2.

## Vì sao đúng
Hai lựa chọn ở cột chưa phủ đầu tiên loại trừ nhau và bao phủ mọi cách: domino dọc hoặc cặp hai domino ngang. Phần còn lại độc lập nên nhân? Vì mỗi nhánh có f tương ứng, cộng hai số cách.

## Độ phức tạp và biên
O(n) thời gian, O(1) bộ nhớ. Số cách lớn nhanh nên dùng modulo hay số nguyên lớn. Bảng 2×0 có một cách lát rỗng; 2×1 chỉ có domino dọc. Truy hồi áp dụng riêng cho bảng 2 hàng.

## Bài tập
1. Có bao nhiêu cách lát bảng 2×4?
2. Vì sao không thể chỉ đặt một domino ngang ở cột trái nhất?

## Lời giải có giải thích
1. f[4]=f[3]+f[2]=3+2=5.
2. Nó để lại ô còn lại của cột không thể ghép; phải ghép ngang cả hai hàng sang cột kế.

Xem [cheatsheet](/cheatsheet/hsg11-dp-lat-bang-hai-hang-domino/).
