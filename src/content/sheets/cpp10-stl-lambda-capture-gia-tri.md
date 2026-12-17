---
title: "Tra nhanh – Lambda trong C++ – Sao chép giá trị của biến"
summary: "Giữ một bản sao của biến khi lambda được tạo."
grades: [10]
topic: "C++17 · lambda và comparator"
keywords: ["C++17", "STL", "lambda", "capture by value", "closure"]
lesson: "cpp10-stl-lambda-capture-gia-tri"
---

## Ghi nhớ
- [x] chụp bản sao của x.
- [=] chụp theo giá trị các biến dùng trong thân.
- Capture-by-value giữ giá trị tại lúc tạo closure.
- Thay đổi bản chụp không đổi biến ngoài.
- Capture tường minh giúp thấy rõ phụ thuộc.
- Muốn thấy thay đổi bên ngoài cần tham chiếu và vòng đời an toàn.

Ôn [bài bắt biến bằng giá trị trong lambda](/bai-hoc/cpp10-stl-lambda-capture-gia-tri/).
