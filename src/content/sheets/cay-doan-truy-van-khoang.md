---
title: "Tra nhanh – Segment Tree – Truy vấn trên đoạn"
summary: "Gộp các đoạn con để cập nhật điểm và trả lời truy vấn khoảng."
grades: [11]
topic: "Cấu trúc dữ liệu cho truy vấn khoảng"
keywords: ["lớp 11", "segment tree", "cây đoạn", "tổng đoạn"]
lesson: "cay-doan-truy-van-khoang"
---

## Ghi nhớ

- Nút cha gộp kết quả của hai nút con.
- Lá trong phần mảng chứa một phần tử; lá đệm trong cây có giá trị trung hòa.
- Chỉ số truy vấn trong ví dụ là khoảng nửa mở `[l, r)`.
- Cập nhật điểm và truy vấn: `O(log n)`; xây cây: `O(n)`.
- Tổng dùng `+`, phần tử trung hòa `0`; min dùng `min`, phần tử trung hòa là giá trị lớn vô cùng.
- Phép gộp cần kết hợp được để chia/gộp đoạn an toàn.

Ôn [bài Cây đoạn cho truy vấn khoảng](/bai-hoc/cay-doan-truy-van-khoang/).
