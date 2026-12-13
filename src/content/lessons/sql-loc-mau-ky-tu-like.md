---
title: "Lọc mã bản ghi theo mẫu ký tự bằng SQL LIKE"
summary: "Dùng phần cố định và ký tự đại diện để lọc các chuỗi theo quy ước đặt mã."
grades: [9]
topic: "Lọc mẫu chuỗi trong SQL"
keywords: ["lớp 9", "SQL", "LIKE", "ký tự đại diện", "mã bản ghi"]
---

## Mục tiêu

- Đọc ý nghĩa của `%` và `_` trong một mẫu LIKE.
- Chọn mẫu theo phần đầu, phần cuối hoặc độ dài cần cố định.
- Dự đoán dòng nào được giữ từ một tập dữ liệu nhỏ.

## Giải thích

`LIKE` so cả chuỗi với một mẫu. Phần chữ và số thông thường phải khớp theo quy tắc so sánh của hệ quản trị. `%` đại diện cho từ không đến nhiều ký tự, còn `_` đại diện cho đúng một ký tự.

Ví dụ, `'T3-%'` khớp mọi mã có đầu `T3-`, kể cả chính chuỗi `T3-`. Mẫu `'T3-__'` chỉ khớp các mã còn đúng hai ký tự sau phần đầu đó. Hai ký tự có thể là chữ hoặc số, nên cần quy tắc riêng nếu mã phải là số.

## Ví dụ

Nhóm hậu cần dùng SQL để tìm các khay thuộc dãy K2 có hậu tố đúng hai ký tự.

```sql
WITH khay(ma) AS (
  VALUES ('K2-04'), ('K2-17'), ('K2-103'), ('K3-04'), ('K2-AA')
)
SELECT ma FROM khay WHERE ma LIKE 'K2-__' ORDER BY ma;
```

Kết quả lần lượt là `K2-04`, `K2-17`, `K2-AA`. Mẫu chỉ kiểm tra vị trí và số lượng ký tự.

## Luyện tập

1. Mẫu `D%7` khớp mã nào trong `D7`, `DD17`, `7D`, `D78`?
2. Viết mẫu tìm chuỗi có đúng ba ký tự với ký tự cuối là `A`.

## Đáp án gợi ý

1. Khớp `D7` và `DD17`. Cả hai bắt đầu bằng `D` và kết thúc bằng `7`.
2. Dùng `LIKE '__A'`.

Xem [cheatsheet của bài](/cheatsheet/sql-loc-mau-ky-tu-like/).
