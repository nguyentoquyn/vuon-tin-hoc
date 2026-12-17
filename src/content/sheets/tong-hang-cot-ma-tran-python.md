---
title: "Tra nhanh – Tổng hàng và cột"
summary: "Dùng danh sách các hàng, truy cập ô bằng bang[r][c] và cộng theo từng chiều."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "ma trận Python", "list lồng nhau", "tổng hàng", "tổng cột"]
lesson: "tong-hang-cot-ma-tran-python"
---

## Ghi nhớ

- Bảng r hàng, c cột: list có r phần tử, mỗi phần tử là một list c số.
- Ô hàng r, cột c: bang[r][c]; chỉ số bắt đầu từ 0.
- Tính tổng hàng: cố định chỉ số hàng, duyệt các cột.
- Tính tổng cột: cố định chỉ số cột, duyệt các hàng.
- Kiểm tra các hàng có cùng độ dài trước khi truy cập theo cột.

~~~python
for cot in range(so_cot):
    tong = 0
    for hang in range(len(bang)):
        tong += bang[hang][cot]
~~~

Với r × c ô, thời gian O(r × c). Ôn [bài Tính tổng hàng và cột](/bai-hoc/tong-hang-cot-ma-tran-python/).
