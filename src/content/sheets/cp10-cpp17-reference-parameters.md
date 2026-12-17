---
title: "Tra nhanh – Tham số tham chiếu trong C++17"
summary: "Dùng tham chiếu để hàm sửa biến của nơi gọi hoặc tránh sao chép dữ liệu chỉ đọc."
grades: [10]
topic: "C++17 · Tham số hàm"
keywords: ["C++17", "tham chiếu", "reference", "hàm", "const"]
lesson: "cp10-cpp17-reference-parameters"
---

## Tra nhanh

- `T x` truyền bản sao của giá trị vào hàm.
- `T& x` tham chiếu đến đối tượng gốc, có thể sửa.
- `const T& x` cho phép đọc mà không sửa qua x.
- Dùng `const T&` cho cấu trúc lớn chỉ cần đọc.
- Không trả tham chiếu đến biến cục bộ đã hết tuổi thọ.
- Tham chiếu phải gắn với một đối tượng hợp lệ.

[Ôn bài học Tham số tham chiếu trong C++17](/bai-hoc/cp10-cpp17-reference-parameters/)