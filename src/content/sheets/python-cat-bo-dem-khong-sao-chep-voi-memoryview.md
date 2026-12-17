---
title: "Tra nhanh – Python – Dùng memoryview để đọc một phần dữ liệu mà không sao chép"
summary: "Tạo lát nhìn, sửa qua lát khi được phép và giải phóng đúng vòng đời."
grades: [12]
topic: "Xử lý dữ liệu nhị phân trong Python"
keywords: ["lớp 12", "memoryview", "bytearray", "lát cắt", "bộ đệm"]
lesson: "python-cat-bo-dem-khong-sao-chep-voi-memoryview"
---

## Tra nhanh

- Dùng `memoryview(...)` trên đối tượng hỗ trợ bộ đệm.
- Lát nhìn có thể tham chiếu dữ liệu gốc mà không sao chép.
- Giá trị nhìn thấy thay đổi khi sửa bộ đệm ghi được.
- Gọi `bytes(...)` để tạo bản sao độc lập.
- Quản lý cả view gốc lẫn các lát con bằng `with` hoặc `release()`.
- Giải phóng lát nhìn trước khi đổi chiều dài `bytearray`.

Ôn [bài học](/bai-hoc/python-cat-bo-dem-khong-sao-chep-voi-memoryview/).
