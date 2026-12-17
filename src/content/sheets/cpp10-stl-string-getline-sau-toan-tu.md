---
title: "Tra nhanh – C++17 – Dùng getline sau khi nhập dữ liệu bằng cin"
summary: "Dọn phần còn lại của dòng trước khi gọi getline."
grades: [10]
topic: "C++17 · nhập chuỗi"
keywords: ["C++17", "STL", "string", "getline", "cin"]
lesson: "cpp10-stl-string-getline-sau-toan-tu"
---

## Ghi nhớ
- operator>> thường để lại dấu phân cách trong luồng.
- getline đọc tới dấu xuống dòng và lấy cả khoảng trắng.
- ignore(max, '\\n') bỏ phần còn lại của dòng hiện tại.
- Đọc một dòng dài m cần O(m) thời gian.
- Dùng numeric_limits<streamsize>::max() để bỏ tới dấu phân cách.
- Chỉ ignore khi thật sự còn phần dòng cũ cần bỏ.

Ôn [bài đọc dòng sau toán tử nhập](/bai-hoc/cpp10-stl-string-getline-sau-toan-tu/).
