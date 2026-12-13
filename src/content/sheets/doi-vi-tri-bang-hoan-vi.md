---
title: "Tra nhanh về đổi vị trí theo hoán vị"
summary: "Kiểm tra từng vị trí đích và xây dựng ánh xạ ngược."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9","hoán vị","ánh xạ","chỉ số","hoán vị nghịch đảo"]
lesson: "doi-vi-tri-bang-hoan-vi"
---

## Ánh xạ thuận và ngược

- **Quy ước** `p[i]` là vị trí mới của thẻ ở vị trí cũ `i`.
- **Miền hợp lệ** gồm các chỉ số từ 0 đến `n - 1`.
- **Hoán vị** dùng đúng một lần mỗi chỉ số.
- **Thực hiện** bằng cách gán thẻ cũ ở `i` vào ô mới `p[i]`.
- **Đảo ngược** bằng quy tắc `q[p[i]] = i`.
- **Giữ nguyên** tương ứng với `p[i] = i` ở mọi vị trí.

Ôn [bài học đầy đủ](/bai-hoc/doi-vi-tri-bang-hoan-vi/).
