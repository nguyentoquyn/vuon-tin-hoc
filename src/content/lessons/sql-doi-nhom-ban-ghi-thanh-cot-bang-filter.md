---
title: "Đưa các nhóm đếm vào từng cột bằng SQL FILTER"
summary: "Tạo báo cáo một dòng mỗi trạm và một cột cho mỗi trạng thái được chọn trước."
grades: [11]
topic: "Tổng hợp có điều kiện trong SQL"
keywords: ["lớp 11", "SQL", "FILTER", "tổng hợp", "pivot"]
---

## Mục tiêu

- Chọn khóa nhóm của mỗi dòng báo cáo.
- Dùng một phép đếm có `FILTER` cho từng danh mục cố định.
- Đối chiếu các cột với tổng số bản ghi để tìm danh mục thiếu.

## Giải thích

Báo cáo đôi khi cần một dòng cho mỗi trạm và các số đếm trạng thái nằm ngang. `GROUP BY` xác định một dòng báo cáo. Mỗi `COUNT(*) FILTER (WHERE ...)` chọn riêng các dòng góp vào một cột trong cùng nhóm. Cách này phù hợp khi biết trước danh sách cột cần hiện.

Đếm thêm `COUNT(*)` toàn nhóm giúp rà các trạng thái chưa được liệt kê hoặc giá trị thiếu. [Tài liệu hàm tổng hợp của SQLite](https://sqlite.org/lang_aggfunc.html).

## Ví dụ

Nhóm trực phân loại yêu cầu thành `nhan` hoặc `tra`. Trạm T1 có hai lượt `nhan` và một lượt `tra`. Trạm T2 chỉ có một lượt `tra`.

```sql
WITH yeu_cau(tram, loai) AS (
  VALUES ('T1', 'nhan'), ('T1', 'tra'), ('T1', 'nhan'), ('T2', 'tra')
)
SELECT tram,
       COUNT(*) FILTER (WHERE loai = 'nhan') AS nhan,
       COUNT(*) FILTER (WHERE loai = 'tra') AS tra,
       COUNT(*) AS tong
FROM yeu_cau
GROUP BY tram
ORDER BY tram;
```

Kết quả là `T1 | 2 | 1 | 3` và `T2 | 0 | 1 | 1`.

## Luyện tập

1. Thêm một yêu cầu `T2, huy`. Dòng T2 có số đếm nào?
2. Viết một biểu thức đếm để thêm cột số yêu cầu bị hủy.

## Đáp án gợi ý

1. Dòng T2 thành `T2 | 0 | 1 | 2`. Hai cột đã có chưa đếm dòng `huy`.
2. `COUNT(*) FILTER (WHERE loai = 'huy') AS huy`.

Xem [cheatsheet của bài](/cheatsheet/sql-doi-nhom-ban-ghi-thanh-cot-bang-filter/).
