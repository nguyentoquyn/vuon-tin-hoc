---
title: "Tra nhanh · Đếm cặp theo phần dư"
summary: "Tra tần suất phần dư bù và cộng số cặp mới khi đọc từng số."
grades: [10]
topic: "Đếm cặp bằng số học chia dư"
keywords: ["lớp 10", "modulo", "tần suất", "cặp chỉ số", "Python"]
lesson: "dem-cap-chia-het-bang-phan-du"
---

## Tra nhanh

- Chọn số chia `k` dương.
- Tính `r = x % k` cho phần tử hiện tại.
- Phần dư ghép với `r` là `(-r) % k`.
- Cộng số lần đã thấy phần dư bù.
- Sau đó cập nhật tần suất của `r`.
- Cặp có hai phần dư bằng nhau vẫn cần hai vị trí khác nhau.

Ôn [bài học](/bai-hoc/dem-cap-chia-het-bang-phan-du/).
