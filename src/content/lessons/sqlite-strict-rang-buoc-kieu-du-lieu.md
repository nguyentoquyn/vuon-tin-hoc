---
title: "Kiểm soát kiểu dữ liệu bằng bảng STRICT của SQLite"
summary: "So sánh kiểu dữ liệu linh hoạt với chế độ STRICT được khai báo riêng cho từng bảng."
grades: [10]
topic: "Kiểu dữ liệu trong SQLite"
keywords: ["lớp 10", "SQLite", "STRICT", "storage class", "kiểu dữ liệu"]
---

## Sau bài này

- Giải thích vì sao SQLite thường có kiểu lưu trữ linh hoạt.
- Tạo bảng STRICT và nhận biết giá trị có thể chuyển kiểu không mất dữ liệu.
- Chọn kiểu ANY khi muốn giữ nguyên kiểu lưu trữ của giá trị.

## Kiểu cột và kiểu lưu trữ

Trong bảng SQLite thông thường, tên kiểu khai báo gợi ý affinity của cột. SQLite có thể đổi giá trị sang kiểu phù hợp nếu chuyển đổi được; ví dụ chuỗi số 123 có thể được lưu thành số nguyên. Nếu không chuyển đổi được, một cột thông thường vẫn có thể lưu giá trị với kiểu lưu trữ khác với kiểu tên cột gợi ý.

Tùy chọn STRICT áp dụng quy tắc chặt hơn cho riêng bảng được khai báo. Tính năng này cần SQLite 3.37.0 trở lên. Bảng STRICT chỉ chấp nhận tên kiểu INT, INTEGER, REAL, TEXT, BLOB hoặc ANY. Với các kiểu ngoài ANY, SQLite vẫn thử chuyển đổi giá trị theo cách thông thường; nó từ chối giá trị không thể chuyển mà không mất thông tin. ANY trong bảng STRICT giữ nguyên lớp lưu trữ, kể cả một chuỗi trông giống số. Xem [tài liệu STRICT Tables](https://www.sqlite.org/stricttables.html) và [kiểu dữ liệu SQLite](https://www.sqlite.org/datatype3.html).

## Ví dụ: điểm phải là số nguyên từ 0 đến 10

    CREATE TABLE DiemBai (
      ma INTEGER PRIMARY KEY,
      ten TEXT NOT NULL,
      diem INTEGER NOT NULL CHECK (diem BETWEEN 0 AND 10)
    ) STRICT;

    INSERT INTO DiemBai VALUES (1, 'An', '8');
    SELECT typeof(diem) FROM DiemBai WHERE ma = 1;

Giả sử bảng đã tạo bằng SQLite 3.37.0 trở lên. Chuỗi 8 chuyển không mất dữ liệu thành số nguyên 8, nên lệnh chèn thành công và typeof trả về integer. Nếu chèn chuỗi tám, SQLite không thể chuyển nó thành số nguyên không mất thông tin nên từ chối. Nếu chèn 12, kiểu dữ liệu hợp lệ nhưng CHECK từ chối vì điểm nằm ngoài khoảng cho phép. STRICT kiểm tra kiểu, còn CHECK vẫn cần cho miền giá trị.

## Luyện tập

1. Với bảng DiemBai, điều gì xảy ra khi chèn điểm là chuỗi tám? Nêu phần kiểm tra từ chối.
2. Bảng STRICT có cột ghi nguyên văn mã 000123 dưới dạng chuỗi. Nên khai báo cột là TEXT hay ANY, và vì sao?

### Đáp án gợi ý

1. SQLite không thể chuyển tám thành số nguyên không mất dữ liệu nên ràng buộc kiểu của bảng STRICT từ chối thao tác.
2. Dùng TEXT để quy định đây là dữ liệu văn bản. ANY cũng giữ nguyên chuỗi trong bảng STRICT, nhưng không áp đặt kiểu lưu trữ văn bản cho mọi giá trị được nhập.

Xem [cheatsheet của bài](/cheatsheet/sqlite-strict-rang-buoc-kieu-du-lieu/).
