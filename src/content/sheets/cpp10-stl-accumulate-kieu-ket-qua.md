---
title: "Tra nhanh – C++17 – Chọn kiểu dữ liệu để tính tổng với std::accumulate"
summary: "Truyền giá trị khởi đầu đúng kiểu để tránh cộng tràn int."
grades: [10]
topic: "C++17 · numeric utilities"
keywords: ["C++17", "STL", "accumulate", "numeric", "overflow"]
lesson: "cpp10-stl-accumulate-kieu-ket-qua"
---

## Ghi nhớ
- accumulate thuộc thư viện <numeric>.
- Kiểu accumulator được chọn từ init.
- Init 0 là int; 0LL là long long.
- Kiểu rộng hơn vẫn phải đủ cho tổng theo giới hạn.
- n phần tử cần O(n) phép kết hợp.
- Bộ nhớ phụ là O(1).

Ôn [bài chọn kiểu tổng khi dùng accumulate](/bai-hoc/cpp10-stl-accumulate-kieu-ket-qua/).
