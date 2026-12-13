---
title: "Đếm hợp ba tập với dấu luân phiên"
summary: "Đếm hợp ba tập bằng cách cộng kích thước từng tập, trừ giao đôi và cộng lại giao ba."
grades: [11]
topic: "Nguyên lý bù trừ HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "bù trừ"]
---

## Mục tiêu
Dùng đúng dấu của bao hàm-loại trừ cho ba tập hữu hạn và giải thích vì sao giao ba được cộng lại.

## Công thức và chứng minh
|A∪B∪C|=|A|+|B|+|C|-|A∩B|-|A∩C|-|B∩C|+|A∩B∩C|.
Xét một phần tử thuộc đúng r trong ba tập. Nếu r=1, nó được tính một lần. Nếu r=2, nó được tính 2 lần ở các tập đơn rồi trừ một lần ở đúng giao đôi, còn một. Nếu r=3, nó được tính 3 lần, bị trừ 3 lần ở giao đôi, rồi được cộng lại một lần ở giao ba: tổng 1. Vậy mỗi phần tử trong hợp được tính đúng một lần.

## Ví dụ có lời giải
Trong 1..30, A là bội của 2, B bội của 3, C bội của 5. Có |A|=15, |B|=10, |C|=6. Giao đôi có lần lượt 5,3,2 phần tử; giao ba có 1 phần tử là 30. Số chia hết cho ít nhất một trong ba là 15+10+6-5-3-2+1=22.

## Bài tập và lời giải
1. Có 12 học sinh học Toán, 9 học Văn, 8 học Tin; giao đôi lần lượt là 4,3,2 và giao ba là 1. Có bao nhiêu em học ít nhất một môn? Lời giải: 12+9+8-4-3-2+1=21.
2. Nếu bỏ số hạng giao ba trong công thức, phần tử thuộc cả ba tập bị đếm bao nhiêu lần? Lời giải: 3-3=0 lần, nên phải cộng lại một lần để đạt đúng một.

Xem [cheatsheet](/cheatsheet/hsg11-nguyen-ly-bu-tru-ba-tap/).
