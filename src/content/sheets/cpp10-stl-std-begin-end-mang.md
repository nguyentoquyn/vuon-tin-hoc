---
title: "Tra nhanh – C++17 – Dùng std::begin và std::end thống nhất"
summary: "Lấy iterator đầu và sau-cuối từ container hoặc mảng C."
grades: [10]
topic: "C++17 · iterator và range"
keywords: ["C++17", "STL", "std::begin", "std::end", "array"]
lesson: "cpp10-stl-std-begin-end-mang"
---

## Ghi nhớ
- std::begin/std::end lấy iterator đầu và mốc sau-cuối.
- Dùng được với container chuẩn và mảng C còn nguyên kiểu.
- end trỏ sau phần tử cuối, không được giải tham chiếu.
- Lấy begin/end O(1); duyệt n phần tử O(n).
- Con trỏ không lưu độ dài mảng.
- Truyền kích thước riêng hoặc dùng container giữ size.

Ôn [bài dùng std::begin và std::end thống nhất](/bai-hoc/cpp10-stl-std-begin-end-mang/).
