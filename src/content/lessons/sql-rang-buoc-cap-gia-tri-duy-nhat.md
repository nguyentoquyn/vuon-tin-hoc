---
title: "Ràng buộc một cặp giá trị phải duy nhất trong SQL"
summary: "Cho từng giá trị xuất hiện ở nhiều hàng rồi chỉ chặn đúng cặp bị lặp bằng UNIQUE nhiều cột."
grades: [10]
topic: "Ràng buộc duy nhất cho tổ hợp cột"
keywords: ["lớp 10","SQL","UNIQUE","ràng buộc nhiều cột","SQLite"]
---

## Mục tiêu

- Chọn các cột định ra một tổ hợp cần giữ duy nhất.
- Dự đoán lệnh thêm hàng được nhận hay bị từ chối.

## Giải thích

Ràng buộc `UNIQUE(cot_1, cot_2)` yêu cầu tổ hợp giá trị của hai cột không lặp lại. Có thể dùng cùng một giá trị của cột thứ nhất nếu cột thứ hai thay đổi. Trong ví dụ SQLite, đặt cả hai cột `NOT NULL` để mỗi tổ hợp có đủ hai giá trị nhận diện. [Tài liệu SQLite về UNIQUE](https://www.sqlite.org/lang_createtable.html#uniqueconst).

## Ví dụ

~~~sql
CREATE TABLE dang_ky (
  ma_nhom TEXT NOT NULL,
  ma_ca TEXT NOT NULL,
  UNIQUE (ma_nhom, ma_ca)
);
INSERT INTO dang_ky VALUES ('MAY', 'S1'), ('MAY', 'C1');
~~~

Nhóm MAY có hai ca khác nhau nên cả hai hàng được lưu.

## Luyện tập

1. Thêm `('MAY', 'S1')` lần nữa có được chấp nhận không?
2. Thêm `('SAO', 'S1')` có được chấp nhận không?

### Đáp án gợi ý

1. Bị từ chối vì tổ hợp đúng hai giá trị đã có.
2. Được vì nhóm SAO tạo tổ hợp mới với ca S1.

Xem [cheatsheet của bài](/cheatsheet/sql-rang-buoc-cap-gia-tri-duy-nhat/).
