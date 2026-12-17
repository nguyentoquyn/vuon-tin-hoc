---
title: "Gom nhóm và thống kê dữ liệu bằng SQL"
summary: "Dùng hàm tổng hợp, GROUP BY và HAVING để tóm tắt dữ liệu theo từng nhóm."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "GROUP BY", "HAVING", "AVG", "COUNT", "cơ sở dữ liệu"]
---

## Sau bài này

- Dùng `COUNT`, `SUM`, `AVG`, `MIN` hoặc `MAX` để tóm tắt các hàng.
- Gom những hàng cùng giá trị bằng `GROUP BY`.
- Phân biệt lọc hàng bằng `WHERE` với lọc nhóm bằng `HAVING`.

## Từ từng hàng đến một kết quả cho mỗi nhóm

Giả sử bảng `KetQua(ma_tv, lan, diem)` lưu điểm của từng lượt luyện tập. Nếu muốn biết điểm trung bình và số lượt của mỗi thành viên, ta cần nhóm các hàng có cùng `ma_tv`:

```sql
CREATE TABLE KetQua(ma_tv TEXT, lan INTEGER, diem REAL);
INSERT INTO KetQua VALUES ('A',1,9), ('A',2,7), ('A',3,8), ('A',4,4), ('B',1,6);

SELECT ma_tv, AVG(diem) AS diem_tb, COUNT(*) AS so_luot
FROM KetQua
GROUP BY ma_tv
ORDER BY diem_tb DESC, ma_tv ASC;
```

`AVG` tính trung bình; `COUNT(*)` đếm số hàng trong nhóm. `GROUP BY ma_tv` tạo một nhóm cho mỗi mã thành viên. `ORDER BY` sắp kết quả để các điểm trung bình cao hơn xuất hiện trước; mã thành viên làm tiêu chí phụ khi bằng điểm.

Các hàm thường dùng khác:

- `SUM(diem)` — tổng điểm trong nhóm.
- `MIN(diem)` và `MAX(diem)` — điểm nhỏ nhất và lớn nhất.
- `COUNT(*)` — số hàng.

## Lọc trước hay sau khi gom nhóm?

`WHERE` lọc từng hàng trước khi gom; `HAVING` lọc kết quả của nhóm sau khi tính tổng hợp. Ví dụ chỉ giữ thành viên có điểm trung bình từ 8 trở lên:

```sql
SELECT ma_tv, AVG(diem) AS diem_tb
FROM KetQua
WHERE lan <= 3
GROUP BY ma_tv
HAVING AVG(diem) >= 8
ORDER BY diem_tb DESC, ma_tv ASC;
```

Ở đây, `WHERE` chỉ lấy ba lượt đầu, rồi SQL tính trung bình riêng cho mỗi thành viên. `HAVING` bỏ các nhóm có trung bình dưới 8. Nếu điều kiện hỏi về một giá trị tổng hợp như `AVG(diem)`, hãy đặt nó ở `HAVING`.

## Thực hành và tự kiểm tra

Thêm một thành viên có điểm `6` và `10`; tính trung bình trước, rồi kiểm tra thành viên đó có còn qua điều kiện `HAVING AVG(diem) >= 8` không. Thử bỏ `GROUP BY` và giải thích vì sao câu truy vấn không còn cho kết quả riêng theo từng thành viên.

1. `WHERE` lọc ở giai đoạn nào?
2. Muốn bỏ các nhóm có ít hơn hai lượt, dùng mệnh đề nào với `COUNT(*)`?
3. `AVG(diem)` tạo ra kết quả cho từng hàng hay từng nhóm?

### Đáp án gợi ý

1. Trước bước gom nhóm.
2. `HAVING COUNT(*) >= 2`.
3. Một kết quả tổng hợp cho mỗi nhóm được tạo bởi `GROUP BY`.
