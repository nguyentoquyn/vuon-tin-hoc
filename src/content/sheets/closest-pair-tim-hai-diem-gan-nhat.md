---
title: "Tra nhanh – Closest pair"
summary: "Tìm cặp điểm Euclid gần nhau nhất bằng chia để trị."
grades: [10]
topic: "Chia để trị trong hình học"
keywords: ["lớp 10","closest pair","hình học"]
lesson: "closest-pair-tim-hai-diem-gan-nhat"
---

## Tra nhanh
- Vét cạn kiểm tra O(n²) cặp.
- Sắp xếp theo x rồi chia thành hai nửa.
- Lấy d là khoảng cách tốt hơn của hai nửa.
- Cặp bắc qua đường chia phải nằm trong dải rộng 2d.
- Quét dải theo y và so một số cố định điểm kế tiếp.
- Giữ thứ tự y trong bước ghép để đạt O(n log n).

Ôn [bài học](/bai-hoc/closest-pair-tim-hai-diem-gan-nhat/).
