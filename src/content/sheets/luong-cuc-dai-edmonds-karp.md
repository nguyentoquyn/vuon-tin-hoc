---
title: "Tra nhanh – Edmonds–Karp tìm luồng cực đại"
summary: "Tìm đường tăng luồng bằng BFS rồi cập nhật mạng dư."
grades: [11]
topic: "Thuật toán mạng và tối ưu"
keywords: ["lớp 11", "luồng", "mạng dư"]
lesson: "luong-cuc-dai-edmonds-karp"
---

## Vòng lặp

1. BFS trên cạnh có dung lượng dư dương.
2. Nếu không tới đích, luồng hiện tại là cực đại.
3. Tìm nút thắt nhỏ nhất trên đường, gửi lượng đó.
4. Trừ ở cạnh xuôi, cộng ở cạnh ngược trong mạng dư.
5. BFS dùng ma trận: `O(V²)` mỗi lượt; tối đa `O(VE)` lượt, nên cận minh họa `O(V³E)`. Danh sách kề giảm chi phí BFS.
6. Nguồn và đích phải hợp lệ, khác nhau; dung lượng không âm.

Nút thắt của `[4, 2, 7]` là `2`.

Ôn [bài Luồng cực đại bằng Edmonds–Karp](/bai-hoc/luong-cuc-dai-edmonds-karp/).
