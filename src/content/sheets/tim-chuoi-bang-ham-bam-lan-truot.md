---
title: "Tra nhanh – Rolling Hash – So sánh các chuỗi con"
summary: "Dùng mã tiền tố và lũy thừa cơ số để lấy mã đoạn nhanh."
grades: [11]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 11", "rolling hash", "chuỗi con", "va chạm"]
lesson: "tim-chuoi-bang-ham-bam-lan-truot"
---

## Sáu điểm cần nhớ

- Chọn cơ số B, mô-đun M và quy ước mã cho ký tự.
- Tính h[i+1] = (h[i]×B + mã ký tự) mod M.
- Lưu lũy thừa B^k mod M cho các độ dài cần dùng.
- Mã đoạn [l,r) là h[r] - h[l]×B^(r-l), chuẩn hóa phần dư.
- So sánh mã trong O(1) sau tiền xử lý tuyến tính.
- Mã bằng nhau có thể va chạm; dùng hai mô-đun hoặc kiểm tra chính xác khi cần.

Ôn [bài Hàm băm lăn](/bai-hoc/tim-chuoi-bang-ham-bam-lan-truot/).

