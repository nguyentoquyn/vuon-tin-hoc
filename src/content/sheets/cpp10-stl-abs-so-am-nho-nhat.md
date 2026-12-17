---
title: "Tra nhanh – C++17 – Cẩn thận khi lấy trị tuyệt đối số nguyên"
summary: "Tránh tràn khi trị tuyệt đối của giá trị nhỏ nhất không biểu diễn được."
grades: [10]
topic: "C++17 · số nguyên và API an toàn"
keywords: ["C++17", "STL", "abs", "INT_MIN", "overflow"]
lesson: "cpp10-stl-abs-so-am-nho-nhat"
---

## Ghi nhớ
- Kiểu signed có thể có trị âm nhỏ nhất với độ lớn không biểu diễn được cùng kiểu.
- abs(INT_MIN) có thể không hợp lệ.
- Nếu kiểu rộng hơn đủ chứa, chuyển trước khi gọi abs.
- Đổi kiểu sau abs là quá muộn.
- Không có kiểu rộng hơn thì cần xử lý biên riêng.
- Trị tuyệt đối O(1) nhưng phải thỏa miền biểu diễn.

Ôn [bài cẩn thận khi lấy trị tuyệt đối số nguyên](/bai-hoc/cpp10-stl-abs-so-am-nho-nhat/).
