---
title: "Tra nhanh – C++17 – Tính khoảng cách giữa hai iterator"
summary: "Chọn std::distance và dự đoán chi phí theo loại iterator."
grades: [10]
topic: "C++17 · iterator và độ phức tạp"
keywords: ["C++17", "STL", "distance", "iterator", "complexity"]
lesson: "cpp10-stl-iterator-distance-chi-phi"
---

## Ghi nhớ
- std::distance tính số bước giữa hai iterator.
- Dùng được tổng quát thay cho phép trừ iterator.
- Random-access distance O(1).
- last phải tới được từ first bằng các bước tăng; map end() đến begin() không hợp lệ.
- Không dùng last - first với iterator map.
- Tránh tính lại distance tuyến tính trong vòng lặp lớn.

Ôn [bài tính khoảng cách giữa hai iterator](/bai-hoc/cpp10-stl-iterator-distance-chi-phi/).
