---
title: "Phân trang theo khóa sắp xếp trong SQL"
summary: "Dùng các giá trị ở dòng cuối làm con trỏ và lấy trang tiếp theo bằng điều kiện so sánh."
grades: [12]
topic: "Tổ chức và tối ưu cơ sở dữ liệu"
keywords: ["lớp 12","SQL","keyset pagination","con trỏ","ORDER BY","khóa phụ"]
---

## Mục tiêu

- Thiết kế thứ tự có cột cuối phân biệt mọi bản ghi.
- Viết điều kiện tìm dòng đứng sau con trỏ với hai chiều sắp xếp.
- Phân tích tác động của bản ghi thêm hoặc đổi vị trí giữa các trang.

## Dùng giá trị của dòng cuối

Với `ORDER BY diem DESC, ma ASC`, điểm lớn đứng trước. Khi bằng điểm, mã nhỏ đứng trước. Giả sử mã duy nhất và hai cột đều có giá trị. Sau khi trả một trang, lưu cặp điểm và mã của dòng cuối. Trang sau lấy các hàng có điểm thấp hơn hoặc có cùng điểm và mã lớn hơn. Điều kiện phải dùng cùng thứ tự và quy tắc so sánh với lúc tạo con trỏ.

## Ví dụ đọc bảng điểm theo trang

Bảng `KetQua` có các hàng `(A03, 100)`, `(A01, 90)`, `(A04, 90)` và `(A02, 85)` theo thứ tự cần hiển thị. Trang đầu giới hạn hai hàng nên con trỏ là điểm 90, mã A01.

```sql
CREATE TABLE KetQua(ma TEXT PRIMARY KEY, diem INTEGER NOT NULL);
INSERT INTO KetQua VALUES ('A03',100), ('A01',90), ('A04',90), ('A02',85);

SELECT ma, diem
FROM KetQua
WHERE diem < 90
   OR (diem = 90 AND ma > 'A01')
ORDER BY diem DESC, ma ASC
LIMIT 2;
```

Ví dụ điền sẵn điểm 90 và mã A01 của con trỏ. Trang mới gồm A04 và A02. Thêm hàng trên con trỏ giữa hai lượt có thể khiến hàng đó chỉ được thấy sau khi đọc lại từ đầu. Nếu điểm các hàng cũ thay đổi, chúng cũng có thể vượt qua ranh giới giữa hai lần đọc. Muốn giữ đúng một phiên bản kết quả cần dùng ảnh chụp dữ liệu hoặc mốc phiên bản phù hợp.

## Thực hành

1. Nếu thêm A05 có 90 điểm sau khi đọc trang đầu, trang tiếp theo với giới hạn 2 trả mã nào?
2. Nếu chỉ dùng điều kiện `diem < 90`, dòng nào của dữ liệu gốc bị bỏ qua?
3. Đổi sắp xếp phụ thành `ma DESC` thì so mã thế nào khi điểm bằng nhau?

### Đáp án gợi ý

1. A04 rồi A05. A02 chuyển sang lượt sau.
2. A04 có đúng 90 điểm nhưng đứng sau A01 theo mã. So chỉ theo điểm làm mất A04.
3. So `ma < 'A01'` khi điểm bằng, vì mã nhỏ hơn đứng sau trong thứ tự giảm dần.

Xem [cheatsheet của bài](/cheatsheet/sql-phan-trang-bang-con-tro/).
