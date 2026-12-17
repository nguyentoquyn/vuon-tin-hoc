---
title: "Tra nhanh – Đọc và gán tuple trong C++17"
summary: "Dùng structured bindings để đặt tên các trường của tuple."
grades: [10]
topic: "C++17 · pair và tuple"
keywords: ["C++17", "STL", "tuple", "structured bindings", "tie"]
lesson: "cpp10-stl-tuple-bindings-va-tie"
---

## Ghi nhớ
- tuple gom nhiều trường có thể khác kiểu.
- std::get<I> dùng chỉ số trường biết lúc biên dịch.
- Structured bindings của C++17 đặt tên các trường theo thứ tự.
- const auto& giúp đọc mà không sao chép tuple.
- std::tie có thể gán các trường vào biến đã tồn tại.
- Chi phí sao chép phụ thuộc chi phí sao chép từng trường.

Ôn [bài đọc và gán tuple trong c++17](/bai-hoc/cpp10-stl-tuple-bindings-va-tie/).
