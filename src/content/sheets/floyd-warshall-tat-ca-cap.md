---
title: "Tra nhanh – Floyd–Warshall tìm đường đi ngắn nhất giữa mọi cặp đỉnh"
summary: "Tìm đường ngắn nhất giữa mọi cặp đỉnh bằng ba vòng lặp."
grades: [11]
topic: "Thuật toán đồ thị nâng cao"
keywords: ["lớp 11", "đồ thị", "đường đi"]
lesson: "floyd-warshall-tat-ca-cap"
---

## Công thức

- Khởi tạo cạnh trực tiếp; đường chưa biết là `INF`; đường từ đỉnh tới chính nó là `0`.
- Với từng `k`, cập nhật `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`.
- Vòng `k` phải ở ngoài để duy trì ý nghĩa “được phép dùng các đỉnh đã xét làm trung gian”.
- `O(V³)` thời gian, `O(V²)` bộ nhớ; phù hợp đồ thị nhỏ/vừa, không có chu trình âm.
- `d[i][i] < 0` sau cùng báo có chu trình âm.

Ôn [bài Floyd–Warshall tìm đường đi giữa mọi cặp](/bai-hoc/floyd-warshall-tat-ca-cap/).
