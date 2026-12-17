---
title: "Tra nhanh – Tính hậu tố bằng ngăn xếp"
summary: "Đẩy số vào ngăn xếp; gặp phép toán thì lấy hai toán hạng và đẩy kết quả."
grades: [8]
topic: "Thuật toán với ngăn xếp"
keywords: ["lớp 8", "hậu tố", "ngăn xếp", "phép toán"]
lesson: "tinh-hau-to-bang-ngan-xep"
---

## Quy tắc đọc

1. Số → `push` vào ngăn xếp.
2. Phép toán → `pop` toán hạng phải, rồi `pop` toán hạng trái.
3. Tính `trái op phải`; `push` kết quả.
4. Kết thúc hợp lệ: còn đúng một giá trị.

Ví dụ: `8 3 -` → `8 - 3 = 5`, không đảo thứ tự.

- Cần ít nhất hai toán hạng trước một phép toán.
- Biểu thức nhập cần có dấu cách giữa token.
- Thời gian `O(n)` theo số token.

Ôn [bài Tính biểu thức hậu tố](/bai-hoc/tinh-hau-to-bang-ngan-xep/).
