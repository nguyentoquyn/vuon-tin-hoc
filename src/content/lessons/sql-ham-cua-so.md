---
title: "Phân tích từng dòng bằng hàm cửa sổ SQL"
summary: "Tính thứ hạng và số liệu theo nhóm mà vẫn giữ lại từng dòng dữ liệu."
grades: [12]
topic: "Truy vấn phân tích dữ liệu SQL"
keywords: ["lớp 12", "SQL", "window function", "ROW_NUMBER", "PARTITION BY"]
---

## Sau bài này

- Phân biệt hàm cửa sổ với `GROUP BY`.
- Chia dòng thành nhóm bằng `PARTITION BY`.
- Tính thứ hạng hoặc tổng nhóm mà không gộp mất chi tiết từng dòng.

## Tính theo nhóm, giữ nguyên từng dòng

`GROUP BY` thường trả về một dòng cho mỗi nhóm. Hàm cửa sổ thực hiện phép tính trên các dòng liên quan nhưng vẫn để từng dòng ở kết quả. Mệnh đề `OVER` mô tả cửa sổ; `PARTITION BY` chia nhóm và `ORDER BY` quy định thứ tự bên trong nhóm.

Cho bảng `diem(lop, ma_hoc_sinh, ten, diem)`, trong đó `ma_hoc_sinh` là mã duy nhất, ta có thể xếp hạng từng lớp:

```sql
CREATE TABLE diem(ma_hoc_sinh INTEGER PRIMARY KEY, lop TEXT, ten TEXT, diem REAL);
INSERT INTO diem VALUES (1,'12A','An',9), (2,'12A','Bình',9), (3,'12A','Chi',6), (4,'12B','Duy',8);

SELECT
  lop,
  ten,
  diem,
  ROW_NUMBER() OVER (
    PARTITION BY lop
    ORDER BY diem DESC, ma_hoc_sinh ASC
  ) AS hang_trong_lop,
  AVG(diem) OVER (PARTITION BY lop) AS diem_trung_binh_lop
FROM diem;
```

`ROW_NUMBER` đánh số từng dòng trong mỗi lớp; mã học sinh duy nhất làm tiêu chí phụ giúp thứ tự ổn định khi điểm bằng nhau. `AVG ... OVER` tính điểm trung bình của lớp rồi lặp kết quả trên các dòng lớp đó. Hệ quản trị cơ sở dữ liệu cần hỗ trợ hàm cửa sổ.

Nếu chỉ cần trung bình theo lớp, `GROUP BY lop` phù hợp hơn. Nếu cần vừa xem từng học sinh vừa nhìn số liệu lớp, cửa sổ giúp giữ cả hai góc nhìn.

## Tự luyện

Muốn xếp hạng điểm cao trước trong từng lớp, cần thay đổi hay thêm gì vào `PARTITION BY` và `ORDER BY`? Hàm nào trả cùng hạng cho các điểm bằng nhau?

### Đáp án gợi ý

Giữ `PARTITION BY lop`, dùng `ORDER BY diem DESC`. Có thể dùng `RANK()` hoặc `DENSE_RANK()` thay `ROW_NUMBER()` nếu muốn điểm bằng nhau cùng hạng; hai hàm khác nhau ở cách đánh số sau hạng đồng điểm.
