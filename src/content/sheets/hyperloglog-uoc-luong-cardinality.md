---
title: "Tra nhanh – HyperLogLog – Ước lượng số giá trị phân biệt"
summary: "Nhớ mục tiêu đếm distinct, thanh ghi tóm tắt và giới hạn xấp xỉ."
grades: [12]
topic: "Ước lượng dữ liệu phân biệt trên luồng"
keywords: ["lớp 12", "HyperLogLog", "cardinality", "distinct"]
lesson: "hyperloglog-uoc-luong-cardinality"
---

## Tra cứu nhanh

- Cardinality là số giá trị riêng biệt, không phải số bản ghi.
- Hash chọn thanh ghi và cung cấp dấu hiệu thống kê cho ước lượng.
- Một mảng thanh ghi nhỏ tóm tắt nhiều giá trị đã gặp.
- Bộ nhớ không cần tăng theo tổng số sự kiện như lưu toàn bộ tập.
- Kết quả là ước lượng có sai số, phụ thuộc cách hash và hiệu chỉnh.
- Không dùng cấu trúc này để liệt kê phần tử hay chốt số liệu chính xác.

Ôn [bài học](/bai-hoc/hyperloglog-uoc-luong-cardinality/).
