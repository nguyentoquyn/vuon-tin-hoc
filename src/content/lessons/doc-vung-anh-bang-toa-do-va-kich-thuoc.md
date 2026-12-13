---
title: "Đọc vùng cắt ảnh bằng góc và kích thước"
summary: "Xác định tập điểm ảnh của một vùng bằng góc trên bên trái, chiều rộng và chiều cao."
grades: [6]
topic: "Tọa độ hình chữ nhật trong ảnh số"
keywords: ["lớp 6","ảnh số","tọa độ","vùng cắt"]
---

## Sau bài này

- Mô tả vị trí điểm ảnh trong hệ tọa độ tính từ góc trên trái.
- Tìm điểm ảnh cuối của vùng cắt và kiểm tra vùng nằm trong ảnh.

## Chiều rộng đếm cả điểm đầu

Trong ảnh của bài này, cột `x` bắt đầu ở 0 và tăng sang phải, hàng `y` bắt đầu ở 0 và tăng xuống dưới. Để mô tả một vùng cắt hình chữ nhật, ghi `(x, y)` của điểm trên trái, chiều rộng `w` và chiều cao `h`. Vùng rộng `w` lấy từ cột `x` đến `x + w − 1`. Công thức tương tự cho hàng.

Điểm đầu được tính là một trong số `w` cột hoặc `h` hàng. Ảnh rộng 12 và cao 8 có cột từ 0 đến 11 và hàng từ 0 đến 7. Vùng cắt hợp lệ cần có `w`, `h` dương và các điểm đầu cuối đều nằm trong ảnh.

## Ví dụ

Chọn vùng góc `(3, 2)`, rộng 4, cao 2. Các cột là `3, 4, 5, 6`, các hàng là `2, 3`. Góc dưới phải là `(6, 3)` và toàn vùng có 8 điểm ảnh.

## Tự luyện

1. Tìm góc dưới phải của vùng góc `(0, 4)`, rộng 5 và cao 3.
2. Ảnh rộng 10 và cao 8. Vùng góc `(8, 6)`, rộng 3 và cao 2 có nằm trọn trong ảnh không? Sửa chiều rộng nếu giữ nguyên góc.

### Đáp án gợi ý

1. Góc dưới phải là `(4, 6)`.
2. Vùng chạy tới cột 10, trong khi cột cuối hợp lệ là 9. Có thể giảm chiều rộng còn 2, để lấy cột 8 và 9, hàng 6 và 7.
