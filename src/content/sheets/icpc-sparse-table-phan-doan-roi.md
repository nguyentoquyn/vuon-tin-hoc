---
title: "Tra nhanh – Disjoint Sparse Table – Truy vấn đoạn trên dãy tĩnh"
summary: "Tiền xử lý các tiền tố và hậu tố gặp nhau tại một điểm chia."
grades: [12]
topic: "Disjoint Sparse Table – Truy vấn đoạn trên dãy tĩnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","disjoint sparse table","associative query"]
lesson: "icpc-sparse-table-phan-doan-roi"
---

## Tra nhanh

- Hỏi [l,r] với hai đầu bao gồm.
- Lưu hậu tố trái và tiền tố phải.
- Bit cao nhất của l XOR r chọn mức.
- Hỏi một phần tử xử lý riêng.
- Gộp theo thứ tự trái rồi phải.
- Dựng O(n log n), hỏi O(1).

Ôn [bài học](/bai-hoc/icpc-sparse-table-phan-doan-roi/).
