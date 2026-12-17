---
title: "Tra nhanh – C++17 – Sao chép vector tạo một dãy độc lập"
summary: "Hiểu chi phí và tính độc lập khi gán hoặc truyền vector theo giá trị."
grades: [10]
topic: "C++17 · sao chép dữ liệu"
keywords: ["C++17", "STL", "vector", "copy", "bộ nhớ"]
lesson: "cpp10-stl-sao-che-doc-lap"
---

## Ghi nhớ
- vector<int> b = a tạo bản sao độc lập.
- Sửa phần tử của bản sao không sửa vector gốc.
- Sao chép n phần tử thường tốn O(n) thời gian.
- Bản sao thường cần O(n) vùng nhớ bổ sung.
- Cú pháp gán ngắn không có nghĩa là thao tác miễn phí.
- Chỉ đọc vector lớn thì cân nhắc truyền bằng const reference.

Ôn [bài sao chép vector tạo một dãy độc lập](/bai-hoc/cpp10-stl-sao-che-doc-lap/).
