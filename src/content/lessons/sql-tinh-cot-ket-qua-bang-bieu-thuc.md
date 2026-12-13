---
title: "Tính cột kết quả từ dữ liệu gốc bằng SQL"
summary: "Dùng biểu thức trong SELECT và đặt tên cho cột kết quả, giữ nguyên số liệu đã ghi."
grades: [9]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 9","SQL","SELECT","AS","biểu thức số","cột kết quả"]
---

## Mục tiêu

- Tính giá trị của một cột kết quả trên từng hàng.
- Đặt tên cột kết quả bằng `AS`.
- Chọn phép chia giữ phần lẻ trong SQLite.

## Tính khi đọc dữ liệu

Trong `SELECT`, ta có thể dùng tên cột làm số hạng của phép tính. Hệ quản trị tính biểu thức cho từng dòng kết quả rồi đặt tên theo bí danh sau `AS`. Giá trị tính ra xuất hiện trong kết quả truy vấn. Bảng gốc vẫn giữ các cột được khai báo khi tạo.

SQLite có thể chia lấy phần nguyên nếu cả hai số hạng đều là số nguyên. Dùng một số thực như `1.0` trong phép tính để giữ phần lẻ. Các ví dụ dưới đây giả sử mẫu số dương.

## Ví dụ tính số phút còn lại

Bảng `LuotDat` có lượt A đăng ký 45 phút và đã dùng 18. Lượt B đăng ký 30 phút và đã dùng 21.

```sql
CREATE TABLE LuotDat (ma TEXT, ke_hoach INTEGER, da_dung INTEGER);
INSERT INTO LuotDat VALUES ('A', 45, 18), ('B', 30, 21);

SELECT ma, ke_hoach - da_dung AS con_lai,
       1.0 * da_dung / ke_hoach AS ti_le_da_dung
FROM LuotDat ORDER BY ma;
```

A còn 27 phút với tỷ lệ 0,4. B còn 9 phút với tỷ lệ 0,7. Cột `ti_le_da_dung` là tỷ lệ theo thang từ 0 đến 1.

## Thực hành

1. Nếu thêm lượt C đăng ký 20 phút và đã dùng 8, hai cột tính sẽ có giá trị nào?
2. Viết biểu thức đặt tên `phan_tram_da_dung` và cho kết quả theo thang 0 đến 100.
3. Nếu chạy `SELECT da_dung / ke_hoach FROM LuotDat WHERE ma = 'A';` thì SQLite trả số nào?

### Đáp án gợi ý

1. `20 - 8 = 12` và `1.0 * 8 / 20 = 0.4`.
2. `100.0 * da_dung / ke_hoach AS phan_tram_da_dung`.
3. Hai cột đều chứa số nguyên và `18 / 45` cho số nguyên `0`.

Xem [cheatsheet của bài](/cheatsheet/sql-tinh-cot-ket-qua-bang-bieu-thuc/).
