---
title: "Tra nhanh – Dijkstra – Tìm đường đi ngắn nhất khi trọng số không âm"
summary: "Cập nhật khoảng cách tạm thời và chọn đỉnh chưa xét có giá trị nhỏ nhất."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán"
keywords: ["lớp 12", "Dijkstra", "đồ thị có trọng số", "đường đi ngắn nhất"]
lesson: "duong-di-ngan-nhat-dijkstra"
---

## Các bước

1. Gán khoảng cách nguồn bằng `0`, các đỉnh khác bằng vô cùng.
2. Chọn đỉnh chưa xét có khoảng cách tạm nhỏ nhất.
3. Với mỗi cạnh `(u, v, w)`, thử `d[u] + w`.
4. Nếu nhỏ hơn `d[v]`, cập nhật `d[v]`.
5. Đánh dấu `u` đã xét và tiếp tục.

**Điều kiện:** trọng số cạnh không âm. Đường mới tốt hơn khi tổng chi phí nhỏ hơn khoảng cách đang lưu.

Nếu cần khôi phục đường đi, lưu thêm đỉnh trước của mỗi lần cập nhật. Ôn [bài Đường đi ngắn nhất](/bai-hoc/duong-di-ngan-nhat-dijkstra/).
