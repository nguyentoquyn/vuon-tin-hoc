---
title: "Tra nhanh – C++17 – Kiểm tra nguy cơ tràn số khi tính std::lcm"
summary: "Dự đoán lcm vượt kiểu và kiểm tra phép nhân trước khi tạo kết quả."
grades: [10]
topic: "C++17 · std::lcm và tràn số"
keywords: ["C++17", "STL", "std::lcm", "numeric", "overflow"]
lesson: "cpp10-stl-gcd-lcm-va-gioi-han"
---

## Ghi nhớ
- std::lcm thuộc <numeric> từ C++17.
- Kết quả là kiểu chung và không âm.
- Độ lớn đối số lẫn kết quả phải vừa kiểu chung.
- Vi phạm miền biểu diễn gây hành vi không xác định, không có cờ lỗi.
- Với số không âm, xử lý riêng trường hợp có số 0.
- Chia cho gcd rồi kiểm tra a/g ≤ max/b trước khi nhân.

Ôn [bài kiểm tra miền trước khi gọi std::lcm](/bai-hoc/cpp10-stl-gcd-lcm-va-gioi-han/).
