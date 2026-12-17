---
title: "Tra nhanh – Phân rã trọng tâm – Tìm đỉnh được đánh dấu gần nhất"
summary: "Chia cây cân bằng để tìm đỉnh được đánh dấu gần nhất."
grades: [10]
topic: "Chia để trị trên cây"
keywords: ["lớp 10","centroid decomposition","cây"]
lesson: "centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat"
---

## Tra nhanh
- Centroid để lại thành phần không quá nửa kích thước.
- Tách đệ quy các thành phần để tạo cây centroid.
- Mỗi đỉnh lưu centroid tổ tiên và khoảng cách tới chúng.
- Thêm dấu u: cập nhật best[c] bằng dist(u,c).
- Hỏi v: lấy min của dist(v,c)+best[c].
- Bài này chỉ thêm dấu; xóa dấu cần cấu trúc khác.

Ôn [bài học](/bai-hoc/centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat/).
