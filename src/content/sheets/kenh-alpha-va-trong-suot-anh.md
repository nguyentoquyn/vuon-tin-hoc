---
title: "Tra nhanh – Kênh alpha"
summary: "Đọc RGBA và dự đoán lớp trong suốt hòa với nền ra sao."
grades: [9]
topic: "Kênh alpha trong hình ảnh số"
keywords: ["lớp 9","alpha","RGBA","độ trong suốt","pixel"]
lesson: "kenh-alpha-va-trong-suot-anh"
---

## Tra nhanh

1. RGB mô tả màu; alpha mô tả mức đục của pixel.
2. Alpha 0 là trong suốt; alpha 255 thường là đục hoàn toàn.
3. Alpha ở giữa cho phép nhìn thấy một phần nền.
4. Màu hiển thị phụ thuộc màu lớp trước, alpha và màu nền.
5. màu cuối ≈ α × màu trước + (1−α) × màu nền.
6. Kiểm tra ảnh trong suốt trên nền phù hợp với nơi sẽ dùng.

## Ví dụ

Lớp đỏ (255,0,0) với α≈0,5 trên nền xanh (0,0,255) hiện gần (128,0,127).

Ôn [bài Kênh alpha tạo độ trong suốt trong ảnh](/bai-hoc/kenh-alpha-va-trong-suot-anh/).

