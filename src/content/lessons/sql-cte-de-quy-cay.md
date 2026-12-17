---
title: "Duyệt quan hệ phân cấp bằng CTE đệ quy"
summary: "Mở rộng truy vấn từng tầng để tìm các nút con trong một cấu trúc phân cấp."
grades: [11]
topic: "Truy vấn phân cấp trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "CTE đệ quy", "WITH RECURSIVE"]
---

## Sau bài này

- Phân biệt phần gốc với bước đệ quy trong CTE.
- Truy vấn các thế hệ con từ một nút bắt đầu.
- Nhận ra dữ liệu có chu trình cần được ngăn hoặc xử lý.

## Từ nút gốc đi xuống từng tầng

Một bảng phân cấp có thể lưu `id` và `parent_id`. `WITH RECURSIVE` kết hợp phần gốc (anchor) với bước nối các hàng con của kết quả trước. Ví dụ dưới đây tìm đơn vị có mã 10 và tất cả đơn vị bên dưới nó.

```sql
CREATE TABLE don_vi(id INTEGER PRIMARY KEY, parent_id INTEGER REFERENCES don_vi(id));
INSERT INTO don_vi VALUES (10,NULL), (11,10), (12,10), (13,12);

WITH RECURSIVE cay AS (
  SELECT id, parent_id, 0 AS cap
  FROM don_vi
  WHERE id = 10
  UNION ALL
  SELECT d.id, d.parent_id, c.cap + 1
  FROM don_vi AS d
  JOIN cay AS c ON d.parent_id = c.id
)
SELECT id, parent_id, cap
FROM cay;
```

Phần đầu chọn nút gốc; phần sau nối con với nút đã tìm ở lượt trước. Hệ quản trị có thể dùng cú pháp khác. Dữ liệu phân cấp cần tránh chu trình, nếu không truy vấn có thể lặp tới giới hạn đệ quy. Không dùng `UNION ALL` vô hạn trên dữ liệu không kiểm soát.

## Tự luyện

Trong bảng `don_vi`, hàng `id=12` có `parent_id=10`. Khi bắt đầu từ 10, ở tầng nào hàng 12 xuất hiện?

### Đáp án gợi ý

Tầng 1, vì 12 là con trực tiếp của nút gốc 10 ở tầng 0.
