---
title: "Tra nhanh – Cấu trúc DSU – Gộp nhóm và kiểm tra liên thông"
summary: "Dùng find để lấy gốc đại diện và union để hợp nhất hai nhóm rời nhau."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 12", "DSU", "Union-Find", "find", "union"]
lesson: "cau-truc-disjoint-set"
---

## Hai thao tác

- `find(x)`: tìm gốc đại diện của nhóm chứa `x`.
- `union(a, b)`: nếu hai gốc khác nhau, hợp nhất hai nhóm.
- Nén đường đi để những lần `find` sau ngắn hơn.
- Hợp nhất theo kích thước để cây đại diện thấp hơn.
- Nếu `find(a) == find(b)`, hai phần tử đã cùng nhóm.

Ôn [bài Hợp nhóm đỉnh bằng Disjoint Set Union](/bai-hoc/cau-truc-disjoint-set/).
