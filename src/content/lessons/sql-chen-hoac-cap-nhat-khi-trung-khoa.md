---
title: "Chèn hoặc cập nhật một dòng bằng UPSERT trong SQLite"
summary: "Dùng khóa duy nhất để chọn giữa thêm dòng mới và cập nhật dòng cùng khóa."
grades: [11]
topic: "Ghi bản ghi theo khóa duy nhất"
keywords: ["lớp 11", "SQLite", "UPSERT", "ON CONFLICT", "excluded"]
---

## Mục tiêu

- Xác định ràng buộc duy nhất liên quan đến `ON CONFLICT`.
- Dùng `excluded` để lấy giá trị từ dòng đề nghị chèn.
- Dự đoán kết quả khi gửi lại cùng khóa hoặc chèn khóa mới.

## Giải thích

Một bản đồng bộ danh mục có thể chứa mã chưa từng có hoặc mã đã lưu. Với `INSERT ... ON CONFLICT (khóa) DO UPDATE`, SQLite thử chèn. Nếu xung đột với ràng buộc duy nhất đã nêu, nó chạy phần cập nhật trên dòng hiện có. Tiền tố `excluded` truy cập các giá trị của dòng đang đề nghị chèn.

Viết rõ trường nào được cập nhật để tránh vô tình thay số liệu cần giữ. UPSERT xử lý xung đột duy nhất đã chọn. Các kiểm tra khác như `NOT NULL` vẫn áp dụng cho thao tác. [Tài liệu UPSERT của SQLite](https://sqlite.org/lang_upsert.html).

## Ví dụ

Góc thiết bị lưu mỗi mã bộ dụng cụ cùng tên kệ và số bộ.

```sql
CREATE TABLE ton_kho (
  ma TEXT PRIMARY KEY,
  ke TEXT NOT NULL,
  so_bo INTEGER NOT NULL
);
INSERT INTO ton_kho VALUES ('VT-5', 'Bắc', 4);

INSERT INTO ton_kho (ma, ke, so_bo) VALUES ('VT-5', 'Nam', 7)
ON CONFLICT (ma) DO UPDATE SET so_bo = excluded.so_bo;
SELECT * FROM ton_kho;
```

Dòng `VT-5` vẫn ở kệ `Bắc` vì phần cập nhật chỉ chạm `so_bo`. Số bộ đổi thành `7`.

## Luyện tập

1. Chạy câu UPSERT với mã `VT-9` chưa tồn tại, kệ `Nam`, số bộ 3. Dòng mới mang giá trị nào?
2. Muốn cũng cập nhật kệ khi mã trùng, thêm phép gán gì?

## Đáp án gợi ý

1. Dòng được chèn với mã `VT-9`, kệ `Nam` và số bộ 3.
2. Trong danh sách `SET`, thêm `ke = excluded.ke`.

Xem [cheatsheet của bài](/cheatsheet/sql-chen-hoac-cap-nhat-khi-trung-khoa/).
