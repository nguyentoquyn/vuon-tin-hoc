---
title: "Tra nhanh – One-hot encoding"
summary: "Tạo cột nhị phân cho nhãn phân loại không có thứ tự tự nhiên."
grades: [12]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 12", "one-hot", "categorical"]
lesson: "ma-hoa-danh-muc-onehot"
---

## Khi nào dùng

- Danh mục không có thứ tự tự nhiên, như màu hoặc loại.
- Mỗi nhãn thành một cột 0/1.
- Fit encoder trên train; đưa vào pipeline.
- Chọn xử lý nhãn mới (`handle_unknown`) rõ ràng.
- Nhiều nhãn hiếm có thể tạo nhiều cột; cân nhắc kích thước.

Ôn [bài Mã hóa đặc trưng phân loại bằng One-Hot Encoding](/bai-hoc/ma-hoa-danh-muc-onehot/).
