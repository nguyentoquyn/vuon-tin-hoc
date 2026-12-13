---
title: "Tra nhanh · Tương thích schema"
summary: "Ôn producer, consumer, backward và forward compatibility."
grades: [12]
topic: "Tiến hóa schema giữa các phiên bản"
keywords: ["lớp 12", "schema", "backward", "forward", "consumer"]
lesson: "schema-compatibility-khi-nang-cap"
---

## Tra cứu nhanh

- Producer ghi bản ghi; consumer đọc bản ghi.
- Backward thường kiểm tra reader mới đọc dữ liệu cũ.
- Forward thường kiểm tra reader cũ xử lý dữ liệu phiên bản mới.
- Thêm trường tùy chọn thường dễ tương thích hơn đổi tên bắt buộc.
- Giá trị mặc định giúp reader mới xử lý bản ghi cũ thiếu trường.
- Thử kết hợp các phiên bản producer và consumer trước khi phát hành.

Ôn [bài học](/bai-hoc/schema-compatibility-khi-nang-cap/).
