---
title: "Tra nhanh – Tìm cặp có tổng cho trước bằng hai con trỏ"
summary: "Trên dãy tăng, dịch đầu trái khi tổng thiếu và đầu phải khi tổng thừa."
grades: [7]
topic: "Thuật toán trên dãy đã sắp xếp"
keywords: ["lớp 7", "hai con trỏ", "tổng cặp", "dãy đã sắp xếp"]
lesson: "tim-cap-co-tong-hai-con-tro"
---

## Quy tắc

- Khởi tạo `trai = 0`, `phai = n - 1` và chỉ xét khi `trai < phai`.
- Nếu `ds[trai] + ds[phai]` nhỏ hơn mục tiêu, tăng `trai`.
- Nếu tổng lớn hơn mục tiêu, giảm `phai`.
- Nếu bằng mục tiêu, trả về cặp chỉ số; hết khoảng thì không có cặp.

**Điều kiện:** dãy đã sắp xếp tăng dần. Thời gian sau bước sắp xếp là `O(n)`.

Ôn [bài Tìm cặp có tổng bằng hai con trỏ](/bai-hoc/tim-cap-co-tong-hai-con-tro/).
