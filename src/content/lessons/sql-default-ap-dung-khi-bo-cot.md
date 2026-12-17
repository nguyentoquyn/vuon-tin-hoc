---
title: "Điền giá trị mặc định khi câu INSERT bỏ qua một cột"
summary: "Dùng DEFAULT trong lược đồ và dự đoán khác biệt giữa bỏ cột và truyền NULL rõ ràng."
grades: [10]
topic: "Giá trị mặc định trong SQL"
keywords: ["lớp 10", "SQL", "DEFAULT", "INSERT", "NULL"]
---

## Mục tiêu

- Đọc giá trị `DEFAULT` từ định nghĩa cột.
- Viết `INSERT` có danh sách cột để chủ động dùng mặc định.
- Dự đoán kết quả khi cung cấp giá trị cụ thể hoặc `NULL`.

## Giải thích

Giá trị `DEFAULT` mô tả giá trị dùng cho một cột khi câu `INSERT` bỏ qua cột đó. Danh sách cột ở câu `INSERT` cho biết trường nào được cung cấp. Cung cấp một giá trị cụ thể sẽ dùng giá trị đó, trong phạm vi các ràng buộc khác.

Trong ví dụ SQLite này, ghi rõ `NULL` là yêu cầu lưu giá trị thiếu. Nó giữ là `NULL` nếu cột cho phép. Nếu cột có `NOT NULL`, câu lệnh thông thường sẽ bị từ chối. `DEFAULT` được dùng lúc thêm bản ghi theo quy tắc chèn, nên các lệnh `UPDATE` bình thường có thể gán giá trị khác.

## Ví dụ

Mỗi nhóm dọn khu sinh hoạt có mặc định hai bộ dụng cụ. Một nhóm cần bốn bộ và một nhóm chưa xác nhận số lượng.

```sql
CREATE TABLE chuong_trinh (
  ten TEXT PRIMARY KEY,
  so_bo INTEGER DEFAULT 2
);

INSERT INTO chuong_trinh (ten) VALUES ('Bàn tre');
INSERT INTO chuong_trinh (ten, so_bo) VALUES ('Bàn gỗ', 4);
INSERT INTO chuong_trinh (ten, so_bo) VALUES ('Bàn giấy', NULL);
SELECT * FROM chuong_trinh;
```

Số bộ của ba dòng lần lượt là `2`, `4` và `NULL`.

## Luyện tập

1. Viết lệnh thêm dòng `Bàn nhựa` dùng số bộ mặc định.
2. Nếu `so_bo` được khai báo `INTEGER NOT NULL DEFAULT 2`, dòng nào trong ví dụ bị từ chối?

## Đáp án gợi ý

1. `INSERT INTO chuong_trinh (ten) VALUES ('Bàn nhựa')`.
2. Dòng `Bàn giấy` vì câu lệnh truyền `NULL` rõ ràng cho cột bắt buộc.

Xem [cheatsheet của bài](/cheatsheet/sql-default-ap-dung-khi-bo-cot/).
