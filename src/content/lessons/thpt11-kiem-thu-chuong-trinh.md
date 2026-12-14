---
title: Thiết kế ca kiểm thử và đánh giá chương trình
summary: Một ca kiểm thử gồm điều kiện đầu vào, kết quả mong đợi và kết quả chạy
  thực tế.
grades:
  - 11
topic: Tin học 11 · Kiểm thử chương trình
keywords:
  - lớp 11
  - kiểm thử
  - ca kiểm thử
  - trường hợp biên
  - đầu ra mong đợi
  - gỡ lỗi
---

## Sau bài này

- Tạo ca kiểm thử có đầu vào và đầu ra mong đợi.
- Bao gồm trường hợp thường, biên và dữ liệu không hợp lệ.
- Giải thích được kiểm thử giúp tăng tin cậy nhưng không chứng minh hết mọi trường hợp.

## Ý tưởng chính

Một ca kiểm thử gồm điều kiện đầu vào, kết quả mong đợi và kết quả chạy thực tế. Kiểm thử tốt nhắm vào các nhánh, giá trị biên và trường hợp dễ gây lỗi. Khi kết quả sai, thu nhỏ ví dụ để tìm nguyên nhân. Chạy nhiều ca thành công vẫn không chứng minh chương trình đúng với mọi đầu vào.

## Ví dụ

Chương trình tìm phần tử nhỏ nhất cần thử một phần tử, nhiều phần tử, số âm, phần tử nhỏ nhất ở cuối và đầu vào rỗng nếu giao diện cho phép. Với mảng rỗng, chương trình nên báo không có kết quả thay vì truy cập phần tử đầu.

## Thực hành

Lập ba ca kiểm thử cho hàm tính trung bình: trường hợp thường, toàn số âm và danh sách rỗng. Ghi đầu ra mong đợi.

## Gợi ý kiểm tra

Trường hợp [2, 4] cho 3; [-2, -4] cho -3; danh sách rỗng cần kết quả được quy định như báo lỗi/không xác định, không chia cho 0.
