---
title: "Tra nhanh – C++17 – Kiểm tra phần tử có trong unordered_set"
summary: "Lưu tập giá trị đã thấy để kiểm tra lặp lại nhanh theo trung bình."
grades: [10]
topic: "C++17 · unordered_set"
keywords: ["C++17", "STL", "unordered_set", "membership", "hash"]
lesson: "cpp10-stl-unordered-set-kiem-tra-thanh-vien"
---

## Ghi nhớ
- unordered_set lưu mỗi giá trị tương đương một lần.
- insert trả cờ cho biết có phần tử mới hay không.
- Thứ tự duyệt không được bảo đảm.
- Insert/find trung bình O(1), trường hợp xấu O(n).
- Lưu k giá trị riêng cần O(k) bộ nhớ.
- Dùng set nếu cần thứ tự khóa ổn định.

Ôn [bài kiểm tra thành viên bằng unordered_set](/bai-hoc/cpp10-stl-unordered-set-kiem-tra-thanh-vien/).
