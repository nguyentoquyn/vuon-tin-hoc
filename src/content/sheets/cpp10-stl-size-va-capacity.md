---
title: "Tra nhanh – C++17 – Phân biệt size và capacity của vector"
summary: "Đọc đúng số phần tử đang có và sức chứa đã cấp phát của vector."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "size", "capacity"]
lesson: "cpp10-stl-size-va-capacity"
---

## Ghi nhớ
- size() đếm phần tử đang sống; capacity() đo chỗ đã cấp.
- reserve(k) không đổi size và không tạo phần tử.
- Chỉ số hợp lệ là 0 đến size() − 1.
- size, capacity và truy cập chỉ số có độ phức tạp O(1).
- reserve có thể chuyển các phần tử hiện có nên tốn O(n).
- Dùng at(i) khi muốn kiểm tra chỉ số lúc chạy.

Ôn [bài phân biệt size và capacity của vector](/bai-hoc/cpp10-stl-size-va-capacity/).
