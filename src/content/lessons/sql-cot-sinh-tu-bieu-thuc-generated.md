---
title: "Tạo cột tính theo dữ liệu cùng dòng trong SQLite"
summary: "Giữ một công thức trong lược đồ với GENERATED ALWAYS và đọc giá trị sau khi cột nguồn được sửa."
grades: [11]
topic: "Thiết kế cột dẫn xuất trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQLite", "generated column", "VIRTUAL", "STORED"]
---

## Mục tiêu

- Chọn một giá trị tính được từ những cột cùng dòng.
- Khai báo cột tính với biểu thức xác định trong SQLite.
- Phân biệt lúc tính của cột `VIRTUAL` và cột `STORED`.

## Giải thích

Một cột sinh lưu công thức trong lược đồ bảng. SQLite tính cột `VIRTUAL` khi cần đọc và tính cột `STORED` khi ghi dòng để lưu kết quả. Ứng dụng ghi vào các cột nguồn, rồi truy vấn cột sinh như một cột của bảng. Quy tắc tính chung tránh phải lặp công thức ở nhiều nơi.

Biểu thức chỉ dựa vào dữ liệu của cùng dòng và hàm vô hướng xác định. Tổng của nhiều dòng nên tính trong truy vấn tổng hợp. [Tài liệu cột sinh của SQLite](https://sqlite.org/gencol.html).

## Ví dụ

Mỗi lần bật máy ghi thời điểm bắt đầu và kết thúc tính theo giây từ cùng một mốc.

```sql
CREATE TABLE lan_chay (
  ma INTEGER PRIMARY KEY,
  bat_dau INTEGER NOT NULL,
  ket_thuc INTEGER NOT NULL CHECK (ket_thuc >= bat_dau),
  thoi_luong INTEGER GENERATED ALWAYS AS (ket_thuc - bat_dau) VIRTUAL
);

INSERT INTO lan_chay (ma, bat_dau, ket_thuc) VALUES (1, 120, 165);
SELECT thoi_luong FROM lan_chay WHERE ma = 1;
```

Kết quả là `45`. Nếu sửa `ket_thuc` thành `173`, lần đọc sau cho `53`.

## Luyện tập

1. Có thể đặt trực tiếp `thoi_luong = 50` trong lệnh cập nhật để đổi kết quả không?
2. Nếu chọn `STORED` thay `VIRTUAL`, thời điểm tính đổi thế nào?

## Đáp án gợi ý

1. Cột được tính từ biểu thức, nên phải cập nhật một cột nguồn hợp lệ để đổi kết quả.
2. SQLite tính giá trị khi ghi dòng và lưu nó, thay cho tính khi đọc.

Xem [cheatsheet của bài](/cheatsheet/sql-cot-sinh-tu-bieu-thuc-generated/).
