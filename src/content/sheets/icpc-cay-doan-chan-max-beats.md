---
title: "Tra nhanh · Chặn điểm cực đại bằng Segment Tree Beats"
summary: "Dùng giá trị lớn thứ hai để biết khi nào thao tác chmin chỉ đụng nhóm cực đại."
grades: [12]
topic: "Chặn điểm cực đại bằng Segment Tree Beats"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","Segment Tree Beats","chmin"]
lesson: "icpc-cay-doan-chan-max-beats"
---

## Tra nhanh

- Giữ max, max thứ hai, số lần max và tổng.
- x≥max thì bỏ qua.
- max thứ hai < x < max thì cập nhật nhanh.
- x bằng max thứ hai cần thận trọng.
- Đẩy giới hạn cha xuống khi đi sâu.
- Chi phí phải xét dồn nhiều thao tác.

Ôn [bài học](/bai-hoc/icpc-cay-doan-chan-max-beats/).
