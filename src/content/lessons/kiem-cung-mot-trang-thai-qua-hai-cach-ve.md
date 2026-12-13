---
title: "Dùng dữ liệu trạng thái chung cho hai cách hiển thị"
summary: "Cập nhật một biến nguồn rồi vẽ lại nhãn và thanh chỉ báo theo cùng giá trị."
grades: [8]
topic: "Một nguồn trạng thái cho nhiều thành phần"
keywords: ["lớp 8","giao diện","biến nguồn","đồng bộ hiển thị"]
---

## Sau bài này

- Chỉ định biến nguồn dùng chung cho hai thành phần.
- Tìm lỗi khi một thành phần hiển thị từ giá trị cũ.

## Kiến thức

Trong mô hình trò chơi, giá trị nang_luong là trạng thái chung. Dòng chữ và chiều dài thanh có thể tính từ biến này mỗi khi trạng thái đổi. Nếu một đoạn mã chỉ thay nhãn mà không thay biến nguồn, thanh và nhãn có thể lệch nhau. Dùng một thao tác cập nhật biến rồi vẽ lại cả hai.

## Ví dụ

Năng lượng là 80 trên thang 100. Trừ 15 cập nhật biến về 65. Giao diện hiện chữ 65 và thanh dài 65% vùng hiển thị.

## Tự luyện

1. Tại sao khi thay chữ thành 45 nhưng biến vẫn là 65 thì hai phần lệch?
2. Năng lượng tăng tới đủ 100. Theo quy tắc ví dụ, nhãn và thanh cần hiển thị gì?

### Đáp án gợi ý

1. Thanh đọc biến 65 còn chữ bị đặt riêng thành 45. Cập nhật biến chung rồi vẽ lại cả hai.
2. Nhãn 100 và thanh đầy 100% vùng hiển thị.
