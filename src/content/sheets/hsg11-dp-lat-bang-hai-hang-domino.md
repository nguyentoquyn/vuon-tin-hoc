---
title: "Tra nhanh – Đếm cách lát bảng 2 × n bằng domino"
summary: "Tra nhanh: Đếm cách lát bảng 2×n bằng domino dọc hoặc ngang."
grades: [11]
topic: "Quy hoạch động tổ hợp"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-lat-bang-hai-hang-domino"
---

## Tra nhanh
- Mô hình: Bảng có 2 hàng và n cột; mỗi domino phủ hai ô cạnh nhau. f[n] là số cách lát bảng 2×n; hai cách khác vị trí domino tính riêng.
- Quy tắc: Xét cột trái nhất chưa phủ. Đặt một domino dọc thì còn bảng 2×(n−1). Nếu đặt ngang ở hàng trên, ô dưới cột đó cũng phải ghép ngang, nên còn bảng 2×(n−2). f[n]=f[n−1]+f[n−2], f[0]=f[1]=1.
- Trace: f[2]=2: hai domino dọc hoặc hai domino ngang. f[3]=3 và f[4]=5. Với n=4, nhánh dọc đầu có f[3]=3 cách; nhánh hai ngang đầu có f[2]=2.
- Lập luận: Hai lựa chọn ở cột chưa phủ đầu tiên loại trừ nhau và bao phủ mọi cách: domino dọc hoặc cặp hai domino ngang. Phần còn lại độc lập nên nhân? Vì mỗi nhánh có f tương ứng, cộng hai số cách.
- Chi phí: O(n) thời gian, O(1) bộ nhớ. Số cách lớn nhanh nên dùng modulo hay số nguyên lớn.
- Biên cần kiểm: Bảng 2×0 có một cách lát rỗng; 2×1 chỉ có domino dọc. Truy hồi áp dụng riêng cho bảng 2 hàng.

Ôn [bài học](/bai-hoc/hsg11-dp-lat-bang-hai-hang-domino/).
