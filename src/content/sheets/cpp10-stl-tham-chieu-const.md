---
title: "Tra nhanh – C++17 – Truyền vector lớn bằng const reference"
summary: "Đọc vector trong hàm mà không tạo bản sao và không cho phép sửa."
grades: [10]
topic: "C++17 · tham số hàm và STL"
keywords: ["C++17", "STL", "vector", "const reference", "hiệu năng"]
lesson: "cpp10-stl-tham-chieu-const"
---

## Ghi nhớ
- Truyền vector theo giá trị có thể sao chép O(n) phần tử.
- const vector<T>& nhận tham chiếu chỉ đọc.
- Tạo tham số tham chiếu là O(1).
- Duyệt n phần tử vẫn tốn O(n).
- const ngăn sửa dữ liệu thông qua tham số này.
- Tham chiếu chỉ hợp lệ khi đối tượng gốc còn sống.

Ôn [bài truyền vector lớn bằng const reference](/bai-hoc/cpp10-stl-tham-chieu-const/).
