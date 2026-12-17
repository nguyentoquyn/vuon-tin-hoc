---
title: "Tra nhanh – C++17 – Khởi tạo và điền std::array an toàn"
summary: "Khởi tạo rõ mọi phần tử và dùng fill khi cần đặt cùng một giá trị."
grades: [10]
topic: "C++17 · array"
keywords: ["C++17", "STL", "array", "khởi tạo", "fill"]
lesson: "cpp10-stl-array-khoi-tao-fill"
---

## Ghi nhớ
- std::array<T, N> a{} khởi tạo giá trị các phần tử.
- Danh sách khởi tạo có thể nêu một phần tử; phần còn thiếu được khởi tạo giá trị.
- fill(x) gán cùng một giá trị cho mọi vị trí.
- fill và khởi tạo N phần tử là O(N).
- Một truy cập chỉ số có chi phí O(1).
- N bằng 0 vẫn là kiểu hợp lệ nhưng không có phần tử.

Ôn [bài khởi tạo và điền std::array an toàn](/bai-hoc/cpp10-stl-array-khoi-tao-fill/).
