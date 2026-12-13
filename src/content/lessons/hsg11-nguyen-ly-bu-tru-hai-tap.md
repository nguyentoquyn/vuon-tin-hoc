---
title: "Đếm hợp hai tập và tránh đếm trùng"
summary: "Tính |A∪B| bằng tổng hai tập trừ phần giao xuất hiện hai lần."
grades: [11]
topic: "Nguyên lý bù trừ HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "bù trừ"]
---

## Mục tiêu
Tính hợp hai tập hữu hạn khi các nhóm có phần tử chung và nhận ra khi nào phép cộng đơn giản đếm trùng.

## Công thức
|A∪B|=|A|+|B|-|A∩B|. Mỗi phần tử chỉ thuộc A được tính một lần, phần tử chỉ thuộc B cũng một lần, còn phần tử trong giao được tính hai lần trước khi trừ một lần. Nếu A,B rời nhau thì giao rỗng và công thức cộng trở lại thành |A|+|B|.

## Ví dụ có lời giải
Trong các số 1..20, có 10 số chẵn, 6 số chia hết cho 3, và 3 số chia hết cho cả hai (6,12,18). Số chia hết cho 2 hoặc 3 là 10+6-3=13. Trừ giao là bắt buộc vì ba số ấy đã được tính trong cả hai danh sách.

## Bài tập và lời giải
1. Lớp có 18 bạn học bóng đá, 14 bạn học cờ, 6 bạn học cả hai. Có bao nhiêu bạn tham gia ít nhất một hoạt động? Lời giải: 18+14-6=26.
2. Một số nguyên 1..50 được chọn. Có bao nhiêu số chia hết cho 4 hoặc 5? Lời giải: có 12 bội của 4, 10 bội của 5, và 2 bội chung (20,40), nên 12+10-2=20.

Xem [cheatsheet](/cheatsheet/hsg11-nguyen-ly-bu-tru-hai-tap/).
