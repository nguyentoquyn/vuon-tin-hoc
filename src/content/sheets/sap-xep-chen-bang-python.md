---
title: "Tra nhanh – Sắp xếp chèn (Insertion Sort)"
summary: "Duy trì một đoạn trái có thứ tự, dời phần tử lớn hơn rồi chèn giá trị kế tiếp."
grades: [7]
topic: "Thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 7", "insertion sort", "sắp xếp chèn", "Python"]
lesson: "sap-xep-chen-bang-python"
---

## Các bước mỗi lượt

1. Lấy `x = ds[i]`.
2. Dịch các giá trị lớn hơn `x` sang phải.
3. Đặt `x` vào vị trí vừa trống.
4. Đoạn từ đầu đến `i` lúc này đã có thứ tự.

- Dùng `>` để giữ thứ tự tương đối của phần tử bằng nhau.
- Trường hợp xấu `O(n²)`; gần có thứ tự có thể chạy ít dịch chuyển.
- Thử dãy rỗng, một phần tử, phần tử lặp và dãy giảm dần.

Ôn [bài Cài đặt sắp xếp chèn bằng Python](/bai-hoc/sap-xep-chen-bang-python/).
