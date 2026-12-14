---
title: Tổ chức dữ liệu bằng mảng một chiều và hai chiều
summary: Mảng một chiều biểu diễn dãy giá trị; mảng hai chiều tiện khi dữ liệu
  có dạng bảng.
grades:
  - 11
topic: Tin học 11 · Mảng và cấu trúc dữ liệu
keywords:
  - lớp 11
  - mảng
  - một chiều
  - hai chiều
  - chỉ số
  - hàng
  - cột
---

## Sau bài này

- Mô tả được mảng một chiều như một dãy phần tử cùng vai trò.
- Đọc được dữ liệu hai chiều theo hàng và cột.
- Duyệt mảng bằng chỉ số hợp lệ và kiểm tra biên.

## Ý tưởng chính

Mảng một chiều biểu diễn dãy giá trị; mảng hai chiều tiện khi dữ liệu có dạng bảng. Trong Python, danh sách lồng nhau thường dùng để mô phỏng lưới; chỉ số bắt đầu từ 0. Cần phân biệt số hàng/cột với chỉ số cuối và kiểm tra mảng rỗng trước khi lấy phần tử.

## Ví dụ

Bảng 3 hàng × 4 cột có hàng mang chỉ số 0, 1, 2 và cột 0, 1, 2, 3. Ô góc dưới phải có chỉ số [2][3], không phải [3][4].

## Thực hành

Cho ma trận 2 hàng và 3 cột. Ghi chỉ số ô cuối cùng và nêu cách duyệt mọi phần tử mà không vượt biên.

## Gợi ý kiểm tra

Ô cuối là [1][2]. Hai vòng lặp dùng i từ 0 đến nhỏ hơn số hàng và j từ 0 đến nhỏ hơn số cột; cần xử lí hàng rỗng hoặc dữ liệu đầu vào không đúng hình dạng.
