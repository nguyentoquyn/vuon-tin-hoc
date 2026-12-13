---
title: "Đặt các giá trị chưa biết xuống cuối kết quả SQL"
summary: "Kiểm thứ tự nhóm NULL riêng với thứ tự tăng giảm của các giá trị có dữ liệu."
grades: [10]
topic: "Vị trí NULL khi sắp xếp truy vấn"
keywords: ["lớp 10","SQL","ORDER BY","NULLS LAST","SQLite"]
---

## Mục tiêu

- Đặt nhóm chưa có số đo xuống cuối danh sách.
- Dùng khóa sắp xếp phụ để xác định thứ tự giữa các giá trị bằng nhau.

## Giải thích

Trong SQLite có hỗ trợ cú pháp này, `ORDER BY diem DESC NULLS LAST` sắp điểm đã có giảm dần và đặt hàng có điểm `NULL` ở cuối. Dùng thêm cột phân biệt như mã để kết quả có thứ tự xác định khi điểm bằng nhau. Câu truy vấn chỉ đổi thứ tự hiển thị. [Tài liệu SQLite về ORDER BY](https://www.sqlite.org/lang_select.html#orderby).

## Ví dụ

~~~sql
WITH nhom(ma, diem) AS (VALUES ('B', 8), ('A', 8), ('C', NULL))
SELECT ma, diem FROM nhom
ORDER BY diem DESC NULLS LAST, ma ASC;
~~~

Kết quả theo mã là A, B, C.

## Luyện tập

1. Muốn điểm tăng dần và mục chưa có điểm vẫn ở cuối, viết phần sắp xếp thế nào?
2. Vì sao mã A đứng trước B dù cả hai cùng điểm 8?

### Đáp án gợi ý

1. `ORDER BY diem ASC NULLS LAST, ma ASC`.
2. Khóa thứ hai là `ma ASC`, đặt A trước B khi điểm bằng nhau.

Xem [cheatsheet của bài](/cheatsheet/sql-dat-gia-tri-chua-biet-cuoi-ket-qua/).
