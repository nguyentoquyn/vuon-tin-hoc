---
title: "Tra nhanh – Tính số Fibonacci bằng quy hoạch động"
summary: "Chọn trạng thái, công thức chuyển và cách lưu kết quả để tránh tính lặp."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "Fibonacci", "quy hoạch động", "memoization"]
lesson: "quy-hoach-dong-fibonacci"
---

## Công thức

- Trạng thái: `F(n)` là số Fibonacci thứ `n`.
- Cơ sở: `F(0) = 0`, `F(1) = 1`.
- Chuyển: `F(n) = F(n - 1) + F(n - 2)` với `n >= 2`.
- Lưu kết quả đã tính: top-down có nhớ hoặc bottom-up từ nhỏ lên.

**Độ phức tạp:** bản đệ quy có nhớ và bản lặp đều `O(n)` thời gian; bản lặp chỉ cần `O(1)` bộ nhớ phụ.

Ôn [bài Quy hoạch động Fibonacci](/bai-hoc/quy-hoach-dong-fibonacci/).
