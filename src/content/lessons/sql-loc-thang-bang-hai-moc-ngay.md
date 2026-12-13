---
title: "Lọc một tháng bằng hai mốc ngày trong SQL"
summary: "Đặt ngày đầu tháng vào kết quả và dùng ngày đầu tháng sau làm mốc dừng."
grades: [10]
topic: "Khoảng ngày nửa mở trong truy vấn"
keywords: ["lớp 10","SQL","lọc ngày","khoảng nửa mở","SQLite"]
---

## Mục tiêu

- Đặt hai điều kiện biên cho tháng có dữ liệu ngày chuẩn hóa.
- Kiểm bản ghi nằm ở đúng hai mốc.

## Giải thích

Khi cột là ngày dạng `YYYY-MM-DD` có độ rộng cố định, thứ tự chữ cũng là thứ tự ngày. Đặt đầu tháng làm cận dưới có lấy và đầu tháng sau làm cận trên không lấy. Khoảng này chứa đúng các ngày trong tháng, kể cả ngày cuối có thay đổi theo lịch.

## Ví dụ

~~~sql
WITH muon(ngay) AS (
  VALUES ('2027-03-01'), ('2027-03-31'), ('2027-04-01')
)
SELECT ngay FROM muon
WHERE ngay >= '2027-03-01' AND ngay < '2027-04-01'
ORDER BY ngay;
~~~

Kết quả gồm ngày 1/3 và 31/3. Ngày 1/4 nằm ở mốc dừng.

## Luyện tập

1. Viết điều kiện lấy ngày trong tháng 12 năm 2027.
2. Nếu đổi dấu `<` thành `<=` trong ví dụ, một ngày nào sẽ xuất hiện thêm?

### Đáp án gợi ý

1. `ngay >= '2027-12-01' AND ngay < '2028-01-01'`.
2. `2027-04-01` sẽ xuất hiện vì biểu thức có lấy mốc trên.

Xem [cheatsheet của bài](/cheatsheet/sql-loc-thang-bang-hai-moc-ngay/).
