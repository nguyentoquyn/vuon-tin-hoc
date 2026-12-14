---
title: Mô phỏng và so sánh thuật toán sắp xếp đơn giản
summary: Sắp xếp biến đổi thứ tự phần tử theo tiêu chí, nhưng không được làm mất
  hoặc tự tạo dữ liệu.
grades:
  - 11
topic: Tin học 11 · Thuật toán sắp xếp
keywords:
  - lớp 11
  - sắp xếp
  - nổi bọt
  - chọn
  - chèn
  - đổi chỗ
  - mô phỏng
---

## Sau bài này

- Theo dõi được trạng thái dãy sau mỗi lượt sắp xếp.
- Phân biệt ý tưởng chọn, chèn và đổi chỗ liền kề.
- Kiểm tra được dãy tăng dần và giữ đúng số phần tử.

## Ý tưởng chính

Sắp xếp biến đổi thứ tự phần tử theo tiêu chí, nhưng không được làm mất hoặc tự tạo dữ liệu. Sắp xếp chọn tìm phần tử nhỏ nhất còn lại; sắp xếp chèn đặt phần tử vào đoạn đã có thứ tự; nổi bọt đổi các cặp kề nhau sai thứ tự. Các thuật toán đơn giản thường cần nhiều phép so sánh khi n lớn.

## Ví dụ

Với [5, 2, 4], sắp xếp chọn đưa 2 lên đầu được [2, 5, 4], rồi chọn 4 cho vị trí thứ hai được [2, 4, 5]. Mỗi lượt cố định thêm một vị trí.

## Thực hành

Mô phỏng hai lượt sắp xếp chọn trên [7, 3, 6, 2]. Ghi dãy sau mỗi lượt và cách xác nhận cuối cùng.

## Gợi ý kiểm tra

Lượt 1: [2, 3, 6, 7]; lượt 2: [2, 3, 6, 7]. Khi hoàn tất, kiểm tra mọi cặp kề thỏa a[i] ≤ a[i+1] và số phần tử/trị số không đổi.
