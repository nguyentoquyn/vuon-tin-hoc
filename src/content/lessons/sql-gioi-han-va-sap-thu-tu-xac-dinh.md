---
title: "Lấy đúng số dòng đầu theo thứ tự xác định bằng SQL"
summary: "Kết hợp ORDER BY và LIMIT, xử lý trường hợp nhiều dòng cùng giá trị xếp hạng."
grades: [10]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 10","SQL","ORDER BY","LIMIT","thứ tự xác định","giá trị bằng nhau"]
---

## Mục tiêu

- Chọn chiều sắp xếp phù hợp cho câu hỏi.
- Viết truy vấn giới hạn số dòng sau sắp xếp.
- Chọn cột phân xử khi nhiều dòng đồng hạng.

## Sắp trước, lấy sau

`ORDER BY` chỉ định thứ tự kết quả. `ASC` sắp tăng dần, `DESC` sắp giảm dần. Khi có nhiều cột, SQL xét cột tiếp theo nếu các cột trước có cùng giá trị. `LIMIT` trong SQLite lấy tối đa số dòng đã ghi từ kết quả theo thứ tự đó. Khi thiếu `ORDER BY`, thứ tự dòng có thể thay đổi theo cách truy vấn được thực thi.

## Ví dụ lấy hai nhóm có điểm cao nhất

Giả sử mã nhóm là duy nhất. Bảng có A03 được 85 điểm, A01 được 85 điểm, A02 được 90 điểm và A04 được 78 điểm. Quy tắc của bài lấy mã đứng trước theo thứ tự chữ khi hòa điểm.

```sql
CREATE TABLE KetQua (ma_nhom TEXT NOT NULL PRIMARY KEY, diem INTEGER NOT NULL);
INSERT INTO KetQua VALUES ('A03', 85), ('A01', 85), ('A02', 90), ('A04', 78);

SELECT ma_nhom, diem
FROM KetQua
ORDER BY diem DESC, ma_nhom ASC
LIMIT 2;
```

Kết quả là A02 rồi A01. Cột mã làm rõ dòng nào được lấy ở mức điểm 85.

## Thực hành

1. Đổi `LIMIT 2` thành `LIMIT 3`. Thứ tự kết quả là gì?
2. Viết phần cuối truy vấn lấy nhóm có điểm thấp nhất, nếu hòa thì lấy mã lớn nhất.
3. Nếu ban tổ chức muốn công bố mọi nhóm đồng điểm ở ngưỡng thứ hai thì `LIMIT 2` có đáp ứng yêu cầu này không?

### Đáp án gợi ý

1. A02, A01, A03.
2. `ORDER BY diem ASC, ma_nhom DESC LIMIT 1`.
3. Truy vấn lấy đúng tối đa hai dòng. Để công bố hết nhóm đồng điểm ở ngưỡng, cần xác định điểm ngưỡng rồi lấy tất cả các nhóm có điểm từ ngưỡng đó trở lên.

Xem [cheatsheet của bài](/cheatsheet/sql-gioi-han-va-sap-thu-tu-xac-dinh/).
