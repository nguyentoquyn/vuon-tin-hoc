---
title: "Tra nhanh – C++17 – Chọn container liên kết theo yêu cầu"
summary: "Cân nhắc thứ tự, khóa duy nhất, bản trùng và chi phí tra cứu."
grades: [10]
topic: "C++17 · lựa chọn container"
keywords: ["C++17", "STL", "map", "set", "unordered_map", "lựa chọn"]
lesson: "cpp10-stl-chon-container-lien-ket"
---

## Ghi nhớ
- map: khóa duy nhất, có thứ tự, thao tác O(log n).
- set: giá trị duy nhất có thứ tự, thao tác O(log n).
- unordered_map: khóa và mapped value, trung bình O(1).
- unordered_set: thành viên không thứ tự, trung bình O(1).
- unordered trường hợp xấu có thể O(n).
- Dùng multi-container khi các khóa tương đương cần lặp.

Ôn [bài chọn container liên kết theo yêu cầu](/bai-hoc/cpp10-stl-chon-container-lien-ket/).
