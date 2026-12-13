---
title: "Đổi số đo về cùng đơn vị trước khi gộp bảng"
summary: "Chọn đơn vị chuẩn, đặt tên cột rõ ràng và kiểm tra tổng bằng số đo đã chuyển đổi."
grades: [10]
topic: "Chuẩn hóa đơn vị đo trong dữ liệu"
keywords: ["lớp 10", "đơn vị đo", "đổi đơn vị", "siêu dữ liệu", "kiểm tra dữ liệu"]
---

## Mục tiêu

- Xác định đơn vị của các cột từ mô tả của nguồn.
- Đổi số liệu theo cùng đơn vị và ghi đơn vị vào tên hoặc mô tả cột.
- Phát hiện kết quả lệch theo một hệ số khi nhập sai đơn vị.

## Giải thích

Hai bảng có thể đo cùng đại lượng với đơn vị khác nhau. Trước khi nối các dòng hoặc cộng tổng, đọc mô tả đơn vị ở mỗi nguồn. Chọn đơn vị đích, áp dụng phép đổi theo nguồn và ghi rõ đơn vị ở trường kết quả như `the_tich_ml`.

Lưu ý không phải mọi phép đổi đều là phép nhân. Ví dụ đổi đơn vị nhiệt độ có thể cần thêm độ lệch. Trong bài này chỉ dùng đơn vị thể tích hoặc chiều dài có hệ số cố định.

## Ví dụ

Hai nhóm ghi số nước đã dùng để rửa chậu. Nhóm A báo `1,8 L`, nhóm B báo `650 mL`. Chọn millilít, dòng A trở thành `1 800`, dòng B là `650`, tổng là `2 450 mL`. Tổng `651,8` từ các giá trị gốc ghép sai hai đơn vị.

## Luyện tập

1. Ba đoạn đường dài `0,75 km`, `340 m`, `160 m`. Tính tổng theo mét.
2. Một nguồn ghi `0,9 L` nhưng dòng chuẩn hóa lại chứa `0,9` trong cột `the_tich_ml`. Lỗi nằm ở bước nào?

## Đáp án gợi ý

1. `750 + 340 + 160 = 1 250 m`.
2. Dòng ấy mới đổi tên cột mà chưa đổi giá trị. `0,9 L` cần thành `900 mL`.

Xem [cheatsheet của bài](/cheatsheet/du-lieu-doi-don-vi-khi-gop-bang/).
