---
title: "Tra nhanh – C++17 – Biến đổi từng phần tử bằng transform"
summary: "Áp dụng cùng một hàm cho mỗi giá trị và ghi kết quả vào range đích."
grades: [10]
topic: "C++17 · thuật toán biến đổi"
keywords: ["C++17", "STL", "transform", "algorithm", "output iterator"]
lesson: "cpp10-stl-transform-tao-day-moi"
---

## Ghi nhớ
- transform áp dụng op lên từng phần tử.
- Đầu ra phải có đủ chỗ hoặc dùng back_inserter.
- back_inserter thêm bằng push_back.
- dst.begin() chỉ hợp lệ để ghi vào phần tử đã tồn tại.
- n phần tử cần O(n) lần gọi op.
- In-place dùng cùng input/output; op không được tự sửa phần tử nguồn.

Ôn [bài biến đổi từng phần tử bằng transform](/bai-hoc/cpp10-stl-transform-tao-day-moi/).
