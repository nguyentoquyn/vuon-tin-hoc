---
title: "Tra nhanh – Tìm kiếm tuần tự bằng iterator trong C++"
summary: "Duyệt const_iterator đến end và báo rõ trường hợp không tìm thấy."
grades: [10]
topic: "C++17 · Tìm tuần tự bằng iterator"
keywords: ["C++17", "tìm kiếm tuần tự", "const_iterator", "end", "độ phức tạp"]
lesson: "cp10-cpp17-linear-search"
---

## Tra nhanh

- Bắt đầu tại cbegin() và dừng trước cend().
- Trả iterator đầu tiên thỏa điều kiện.
- Không tìm thấy thì trả cend().
- So sánh với cend() trước khi giải tham chiếu.
- Không cần dãy được sắp xếp.
- Thời gian O(n), bộ nhớ phụ O(1).

[Ôn bài tìm tuần tự bằng iterator và mốc end](/bai-hoc/cp10-cpp17-linear-search/)
