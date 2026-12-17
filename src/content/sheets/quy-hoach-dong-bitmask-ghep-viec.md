---
title: "Tra nhanh – Bài toán phân công công việc (DP bitmask)"
summary: "Dùng mặt nạ bit cho việc đã giao và chuyển sang việc chưa dùng."
grades: [11]
topic: "Quy hoạch động nâng cao"
keywords: ["lớp 11", "bitmask", "DP"]
lesson: "quy-hoach-dong-bitmask-ghep-viec"
---

## Mẫu trạng thái

- `mask`: các việc đã giao; bit `j` bằng 1 nghĩa là việc `j` đã dùng.
- Người kế tiếp: `mask.bit_count()`.
- Chuyển: thêm một bit 0, cộng chi phí giao việc tương ứng.
- Đáp án ở trạng thái `(1 << n) - 1`.
- `O(n·2ⁿ)` thời gian, `O(2ⁿ)` bộ nhớ; chỉ phù hợp `n` nhỏ.

`1010₂` có hai bit 1, tức đã giao hai việc.

Ôn [bài Quy hoạch động bitmask cho bài toán phân công](/bai-hoc/quy-hoach-dong-bitmask-ghep-viec/).
