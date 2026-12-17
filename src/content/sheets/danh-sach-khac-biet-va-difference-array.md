---
title: "Tra nhanh – Mảng hiệu"
summary: "Ghi hai biên cho mỗi cập nhật đoạn rồi khôi phục bằng tổng tiền tố."
grades: [11]
topic: "Kỹ thuật xử lý nhiều truy vấn trên dãy"
keywords: ["lớp 11", "mảng hiệu", "range update"]
lesson: "danh-sach-khac-biet-va-difference-array"
---

## Cập nhật đoạn đóng `[L,R]`

- `diff[L] += delta`.
- `diff[R+1] -= delta`.
- Quét tổng tiền tố để lấy giá trị cuối từng ô.
- Mỗi cập nhật `O(1)`, khôi phục `O(n)`.
- Tốt khi cập nhật nhiều rồi mới cần cả dãy.

Ôn [bài Mảng hiệu để cộng nhanh nhiều đoạn liên tiếp](/bai-hoc/danh-sach-khac-biet-va-difference-array/).
