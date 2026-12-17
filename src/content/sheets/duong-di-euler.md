---
title: "Tra nhanh – Hierholzer tìm đường đi Euler"
summary: "Kiểm tra bậc đỉnh rồi dùng ngăn xếp để đi qua mỗi cạnh đúng một lần."
grades: [12]
topic: "Đồ thị và thuật toán đường đi"
keywords: ["lớp 12", "Euler", "bậc lẻ", "ngăn xếp", "đồ thị"]
lesson: "duong-di-euler"
---

## Điều kiện đồ thị vô hướng

- Mọi đỉnh có cạnh phải thuộc cùng thành phần liên thông.
- `0` đỉnh bậc lẻ → có thể có chu trình Euler.
- `2` đỉnh bậc lẻ → có thể có đường đi Euler giữa hai đỉnh đó.
- Số đỉnh bậc lẻ khác `0` hoặc `2` → không có đường đi Euler.

Hierholzer: đi theo cạnh chưa dùng bằng ngăn xếp; khi hết cạnh, đưa đỉnh ra lộ trình ngược rồi đảo lại. Gán mã riêng cho từng cạnh.

Ôn [bài Đường đi Euler](/bai-hoc/duong-di-euler/).
