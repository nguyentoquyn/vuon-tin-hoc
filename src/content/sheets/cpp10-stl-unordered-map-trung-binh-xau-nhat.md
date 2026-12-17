---
title: "Tra nhanh – C++17 – Hiểu độ phức tạp của unordered_map"
summary: "Dùng bảng băm và phân biệt tra cứu trung bình với trường hợp xấu."
grades: [10]
topic: "C++17 · unordered_map"
keywords: ["C++17", "STL", "unordered_map", "hash", "độ phức tạp"]
lesson: "cpp10-stl-unordered-map-trung-binh-xau-nhat"
---

## Ghi nhớ
- unordered_map dùng hash và các bucket.
- Thứ tự duyệt không được bảo đảm.
- Tra cứu/chèn/xóa trung bình O(1).
- Trường hợp xấu có thể O(n).
- Duyệt toàn bộ n phần tử O(n).
- Dùng map nếu cần khóa luôn theo thứ tự.

Ôn [bài hiểu độ phức tạp của unordered_map](/bai-hoc/cpp10-stl-unordered-map-trung-binh-xau-nhat/).
