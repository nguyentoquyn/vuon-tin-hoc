---
title: "Tạo nhãn theo điều kiện bằng SQL CASE"
summary: "Dùng CASE để tạo giá trị có điều kiện ngay trong kết quả truy vấn."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "CASE", "điều kiện", "truy vấn"]
---

## Sau bài này

- Viết biểu thức `CASE` với nhiều nhánh điều kiện.
- Nêu được thứ tự kiểm tra các nhánh `WHEN`.
- Dùng `ELSE` để xử lý các trường hợp còn lại.

## Tạo cột kết quả theo điều kiện

Giả sử bảng `KetQua` có mã học sinh và điểm trung bình. Ta có thể tạo nhãn xếp loại trong kết quả truy vấn mà không cần thêm cột lưu sẵn:

```sql
CREATE TABLE KetQua(ma_hs TEXT PRIMARY KEY, lop TEXT, diem_tb REAL NOT NULL);
INSERT INTO KetQua VALUES ('A','11A',8), ('B','11A',6), ('C','11B',5.5);

SELECT ma_hs, diem_tb,
  CASE
    WHEN diem_tb >= 8 THEN 'Tot'
    WHEN diem_tb >= 6 THEN 'Dat'
    ELSE 'Can_on_them'
  END AS xep_loai
FROM KetQua;
```

SQL xét `WHEN` theo thứ tự và dùng nhánh đầu tiên đúng. Vì vậy đặt ngưỡng cao trước; nếu viết `diem_tb >= 6` trước, điểm 9 cũng vào nhánh đó.

## Không nhầm với WHERE

`WHERE` quyết định hàng nào được giữ lại. `CASE` tạo một giá trị cho mỗi hàng còn lại. Có thể kết hợp cả hai:

```sql
SELECT ma_hs,
  CASE WHEN diem_tb >= 8 THEN 'Tot' ELSE 'Can_on_them' END AS nhan
FROM KetQua
WHERE lop = '11A';
```

Cú pháp có thể khác nhẹ giữa các hệ quản trị, nhưng `CASE WHEN ... THEN ... ELSE ... END` là dạng phổ biến.

## Tự kiểm tra

1. Với điểm 7, truy vấn đầu trả nhãn nào?
2. Vì sao cần viết điều kiện `>= 8` trước `>= 6`?
3. Thành phần nào lọc hàng theo lớp: `CASE` hay `WHERE`?

### Đáp án gợi ý

1. `Dat`.
2. Vì nhánh đầu tiên đúng được dùng; nếu đảo thứ tự, mọi điểm từ 6 trở lên sẽ bị gán `Dat`.
3. `WHERE`.
