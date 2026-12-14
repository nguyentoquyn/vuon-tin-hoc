---
title: Ước lượng độ phức tạp thời gian của thuật toán
summary: Kí hiệu O lớn mô tả mức tăng trưởng khi đầu vào lớn, bỏ qua hệ số hằng
  và số hạng thấp hơn.
grades:
  - 11
topic: Tin học 11 · Độ phức tạp thuật toán
keywords:
  - lớp 11
  - độ phức tạp
  - O(1)
  - O(n)
  - O(n²)
  - vòng lặp
  - thuật toán
---

## Sau bài này

- Giải thích được độ phức tạp mô tả tốc độ tăng số thao tác theo kích thước đầu vào.
- Nhận ra được vòng lặp đơn và lồng nhau ở mức cơ bản.
- So sánh được hai cách giải mà không nhầm với thời gian chạy chính xác.

## Ý tưởng chính

Kí hiệu O lớn mô tả mức tăng trưởng khi đầu vào lớn, bỏ qua hệ số hằng và số hạng thấp hơn. Một lượt duyệt dãy thường là O(n); hai vòng lặp cùng chạy tới n thường là O(n²); số bước chia đôi liên tiếp là O(log n). Thời gian thực tế còn phụ thuộc máy, dữ liệu và cài đặt.

## Ví dụ

Đếm tổng các số trong dãy cần một lượt đọc, nên số phép cộng tăng gần tỉ lệ với n. So sánh mọi cặp phần tử cần khoảng n(n−1)/2 lần, tăng gần bậc hai.

## Thực hành

Ước lượng độ phức tạp của một vòng lặp qua n phần tử và hai vòng lặp lồng nhau qua n phần tử. Nêu giả định mỗi thân vòng lặp có chi phí cố định.

## Gợi ý kiểm tra

Vòng đơn O(n); hai vòng lặp đầy đủ O(n²), vì mỗi cặp chỉ số làm việc một lần. Đây là ước lượng số bước theo n, không phải số giây cụ thể.
