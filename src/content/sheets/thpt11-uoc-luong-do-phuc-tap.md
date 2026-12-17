---
title: "Tra nhanh – Ước lượng độ phức tạp thời gian của thuật toán"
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
lesson: thpt11-uoc-luong-do-phuc-tap
---

## Nhớ nhanh

- Giải thích được độ phức tạp mô tả tốc độ tăng số thao tác theo kích thước đầu vào.
- Nhận ra được vòng lặp đơn và lồng nhau ở mức cơ bản.
- So sánh được hai cách giải mà không nhầm với thời gian chạy chính xác.

## Quy trình

1. Đặt n là kích thước đầu vào.
2. Đếm số lần thân lặp theo n, kể cả vòng lặp lồng.
3. Giữ thành phần tăng nhanh nhất và ghi giả định.

## Kiểm tra

Ước lượng độ phức tạp của một vòng lặp qua n phần tử và hai vòng lặp lồng nhau qua n phần tử. Nêu giả định mỗi thân vòng lặp có chi phí cố định.

Vòng đơn O(n); hai vòng lặp đầy đủ O(n²), vì mỗi cặp chỉ số làm việc một lần. Đây là ước lượng số bước theo n, không phải số giây cụ thể.

Ôn [Ước lượng độ phức tạp thời gian của thuật toán](/bai-hoc/thpt11-uoc-luong-do-phuc-tap/).
