---
title: "Tính cục bộ giúp chương trình dùng bộ nhớ đệm CPU"
summary: "Giải thích vì sao truy cập dữ liệu gần nhau có thể tận dụng cache của bộ xử lý."
grades: [11]
topic: "Hệ thống máy tính: tính cục bộ bộ nhớ"
keywords: ["lớp 11", "CPU cache", "tính cục bộ", "bộ nhớ", "hiệu năng"]
---

## Mục tiêu

1. Phân biệt tính cục bộ theo thời gian và theo không gian.
2. Giải thích vì sao duyệt liên tiếp thường tận dụng dữ liệu lân cận.
3. Nhận ra hiệu quả còn phụ thuộc bố trí dữ liệu và phép đo.

## Kiến thức

Bộ xử lý thường nạp dữ liệu theo khối vào cache thay vì lấy từng ô riêng lẻ từ RAM. Tính cục bộ theo không gian có nghĩa chương trình sắp dùng địa chỉ gần địa chỉ vừa đọc; tính cục bộ theo thời gian là chương trình có thể dùng lại dữ liệu gần đây. Vì vậy, với mảng lưu theo hàng, duyệt hết từng hàng thường khai thác các phần tử nằm cạnh nhau. Cấu trúc liên kết bằng con trỏ có thể làm các nút nằm xa nhau. Đây là xu hướng, không phải bảo đảm mọi vòng lặp theo hàng luôn nhanh hơn trong mọi hệ thống.

## Ví dụ

Một ma trận 100×100 lưu liên tiếp theo hàng. Vòng lặp ngoài qua hàng rồi vòng trong qua cột đọc gần nhau; đảo thứ tự làm mỗi bước nhảy tới vị trí cách 100 phần tử. Cache line có thể phải nạp nhiều khối hơn cho cách duyệt cột.

## Luyện tập

1. Mảng 3×4 lưu theo hàng: duyệt từ trái sang phải trong từng hàng khai thác tính cục bộ nào?
2. Vì sao nên đo trên hệ thống thật trước khi kết luận chương trình nhanh hơn?

### Đáp án gợi ý

1. Tính cục bộ theo không gian, vì các ô liền kề được đọc gần nhau.
2. Bộ nhớ đệm, trình biên dịch, kích thước dữ liệu và phần cứng cụ thể đều ảnh hưởng thời gian.

Xem [cheatsheet của bài](/cheatsheet/bo-nho-dem-cpu-va-tinh-cuc-bo/).

