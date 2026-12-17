---
title: "Giá trị NULL và logic ba trạng thái trong SQL"
summary: "Hiểu vì sao NULL không bằng 0 hay chuỗi rỗng và lọc dữ liệu thiếu bằng IS NULL."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "NULL", "IS NULL", "COUNT", "logic ba giá trị"]
---

## Sau bài này

- Phân biệt `NULL` với 0, chuỗi rỗng và giá trị đã biết.
- Dùng `IS NULL` hoặc `IS NOT NULL` để kiểm tra dữ liệu thiếu.
- Giải thích vì sao phép so sánh với `NULL` không cho kết quả đúng/sai thông thường.

## Không biết giá trị khác với giá trị bằng 0

Trong cơ sở dữ liệu, `NULL` biểu thị giá trị vắng mặt hoặc chưa biết. Nó không phải số 0, không phải `''`, và cũng không phải chuỗi chữ `"NULL"`.

Không viết `ghi_chu = NULL`; phép so sánh thường cho trạng thái **không xác định** (UNKNOWN). Hãy dùng:

```sql
CREATE TABLE ThanhVien(ma_tv TEXT PRIMARY KEY, ghi_chu TEXT, email TEXT);
INSERT INTO ThanhVien VALUES ('TV01',NULL,NULL), ('TV02','Mới','a@example.org'), ('TV03','','b@example.org');

SELECT ma_tv, ghi_chu
FROM ThanhVien
WHERE ghi_chu IS NULL;
```

SQL dùng ba trạng thái cho điều kiện: TRUE, FALSE và UNKNOWN. Mệnh đề `WHERE` chỉ giữ hàng mà điều kiện là TRUE; hàng có UNKNOWN cũng không xuất hiện.

Ví dụ, `ghi_chu = 'Mới'` là UNKNOWN khi `ghi_chu` là NULL. Phủ định nó bằng `NOT (ghi_chu = 'Mới')` vẫn là UNKNOWN, chứ không trở thành TRUE. Vì vậy cần viết điều kiện `IS NULL` riêng nếu muốn bao gồm giá trị thiếu.

## NULL và phép đếm

- `COUNT(*)` đếm mọi hàng.
- `COUNT(ghi_chu)` đếm các hàng có `ghi_chu` khác NULL.
- `COALESCE(ghi_chu, 'Chưa ghi')` trả về giá trị thay thế nếu trường là NULL.

Hãy xác định ý nghĩa của dữ liệu trước khi thay NULL bằng giá trị mặc định; “chưa biết” không nhất thiết đồng nghĩa “không có”.

## Tự kiểm tra

1. Điều kiện nào tìm hàng có email chưa được ghi?
2. `COUNT(*)` và `COUNT(email)` có thể khác nhau khi một số email là NULL không?
3. Tại sao `email != 'a@example.org'` không tự động giữ hàng email NULL?

### Đáp án gợi ý

1. `email IS NULL`.
2. Có; `COUNT(email)` bỏ qua giá trị NULL còn `COUNT(*)` đếm mọi hàng.
3. Phép so sánh với NULL cho UNKNOWN; WHERE chỉ giữ TRUE.
