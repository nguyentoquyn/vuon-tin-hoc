---
title: "Tra nhanh – Lambda trong C++ – Truy cập biến qua tham chiếu"
summary: "Cho lambda truy cập biến gốc nhưng phải giữ vòng đời an toàn."
grades: [10]
topic: "C++17 · lambda và vòng đời"
keywords: ["C++17", "STL", "lambda", "capture by reference", "lifetime"]
lesson: "cpp10-stl-lambda-capture-tham-chieu"
---

## Ghi nhớ
- [&x] tham chiếu tới biến x gốc.
- Lambda có thể đọc giá trị mới và sửa biến ngoài.
- [&] capture mọi biến dùng theo tham chiếu.
- Tham chiếu phải còn sống khi lambda được gọi.
- Không lưu closure tham chiếu tới biến cục bộ sắp bị hủy.
- Capture tường minh giúp kiểm tra phụ thuộc dễ hơn.

Ôn [bài bắt biến bằng tham chiếu trong lambda](/bai-hoc/cpp10-stl-lambda-capture-tham-chieu/).
