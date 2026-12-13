---
title: "Tính số chấm cố định bằng giá trị nguyên"
summary: "Lưu đại lượng theo thang cố định và đổi thang khi nhân hai giá trị."
grades: [10]
topic: "Biểu diễn và tính toán với dữ liệu số"
keywords: ["lớp 10","số chấm cố định","hệ số thang","số nguyên","làm tròn"]
---

## Mục tiêu

- Đổi một giá trị thập phân thành số nguyên theo thang đã chọn.
- Cộng các giá trị cùng thang và đổi thang sau phép nhân.
- Nêu được khi nào kết quả cần làm tròn.

## Mã nguyên và thang đo

Với thang 100, giá trị lưu 325 biểu diễn 3,25. Một đơn vị của mã nguyên tương ứng 0,01. Hai mã cùng thang có thể cộng trực tiếp. Với mã ở hai thang khác nhau, đổi về cùng thang trước khi cộng.

Khi nhân hai mã ở thang 100, tích đang ở thang `100 × 100 = 10 000`. Để lưu lại với thang 100, chia tích nguyên cho 100 rồi làm tròn theo quy tắc của bài toán. Nếu kiểu số nguyên có giới hạn, cả giá trị trung gian cũng cần đủ chỗ.

## Ví dụ tính phần pha trộn

Một dung dịch mẫu có lượng 2,35 lít, lưu bằng 235. Hệ số 1,20 lưu bằng 120. Cộng thêm 0,40 lít sẽ cho `235 + 40 = 275`, tức 2,75 lít. Nếu nhân lượng ban đầu với hệ số, ta có `235 × 120 = 28 200`. Chia 100 cho mã 282, đọc thành 2,82 lít.

## Thực hành

1. Mã nào biểu diễn 0,37 và 4,05 ở thang 100? Cộng hai mã rồi đổi về giá trị đọc.
2. Nhân 1,01 với 1,23 rồi làm tròn đến hai chữ số sau dấu phẩy.
3. Cộng mã 125 ở thang 100 với mã 75 ở thang 1000. Viết kết quả ở thang 1000.

### Đáp án gợi ý

1. Mã 37 và 405. Tổng 442 tương ứng 4,42.
2. `101 × 123 = 12 423`. Chia 100 được 124,23 ở thang mã, làm tròn thành 124, đọc là 1,24.
3. Đổi 125 ở thang 100 thành 1250 ở thang 1000. Tổng mã 1325 tương ứng 1,325.

Xem [cheatsheet của bài](/cheatsheet/so-cham-co-dinh-bang-so-nguyen/).
