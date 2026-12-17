---
title: "Tra nhanh – Đường đi Hamilton với quy hoạch động bitmask"
summary: "Lưu tập đã thăm và đỉnh cuối rồi chỉ mở rộng sang đỉnh chưa thăm."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12","Hamilton","đồ thị","bitmask","quy hoạch động","đường đi"]
lesson: "duong-di-hamilton-voi-bitmask"
---

## Mở rộng trạng thái

- **Đường đi Hamilton** thăm tất cả đỉnh, mỗi đỉnh một lần.
- **Mặt nạ** bật bit `v` nếu đã đi qua đỉnh `v`.
- **Trạng thái** gồm mặt nạ và đỉnh cuối.
- **Khởi tạo** mọi trạng thái chỉ có một đỉnh.
- **Mở rộng** sang đỉnh kề có bit chưa bật.
- **Đạt yêu cầu** khi mặt nạ bật tất cả bit.
- **Chi phí** tăng theo `2^n` nên áp dụng cho đồ thị nhỏ.

Ôn [bài học đầy đủ](/bai-hoc/duong-di-hamilton-voi-bitmask/).
