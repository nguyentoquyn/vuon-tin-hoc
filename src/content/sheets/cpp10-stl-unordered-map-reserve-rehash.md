---
title: "Tra nhanh – C++17 – Dự trữ bucket cho unordered_map"
summary: "Giảm rehash khi biết trước số phần tử cần lưu trong bảng băm."
grades: [10]
topic: "C++17 · unordered_map và bộ nhớ"
keywords: ["C++17", "STL", "unordered_map", "reserve", "rehash"]
lesson: "cpp10-stl-unordered-map-reserve-rehash"
---

## Ghi nhớ
- reserve(n) dành bucket cho ít nhất n phần tử theo tải hiện hành.
- reserve có thể dẫn đến rehash.
- rehash làm mọi iterator cũ mất hiệu lực.
- Con trỏ và tham chiếu tới phần tử vẫn hợp lệ qua rehash.
- reserve/rehash thường tuyến tính theo số phần tử, xấu nhất bậc hai.
- Dự trữ trước nếu biết gần đúng số phần tử cần chèn.

Ôn [bài dự trữ bucket cho unordered_map](/bai-hoc/cpp10-stl-unordered-map-reserve-rehash/).
