---
title: "Tra nhanh – Hàng đợi hai đầu đơn điệu (Monotonic Deque)"
summary: "Duy trì chỉ số giảm dần để đọc cực đại mỗi cửa sổ trong O(n)."
grades: [11]
topic: "Tối ưu thuật toán trên dãy"
keywords: ["lớp 11", "deque", "sliding window", "max"]
lesson: "cua-so-truot-cuc-dai-bang-hang-doi"
---

## Các bước

- Deque lưu chỉ số ứng viên theo giá trị giảm dần.
- Bỏ đầu deque nếu chỉ số ra khỏi cửa sổ.
- Bỏ cuối deque nếu giá trị không lớn hơn giá trị mới.
- Đầu deque là cực đại hiện tại.
- Mỗi chỉ số thêm/bỏ tối đa một lần: `O(n)`.

Ôn [bài Tìm giá trị lớn nhất trong mọi cửa sổ bằng deque](/bai-hoc/cua-so-truot-cuc-dai-bang-hang-doi/).
