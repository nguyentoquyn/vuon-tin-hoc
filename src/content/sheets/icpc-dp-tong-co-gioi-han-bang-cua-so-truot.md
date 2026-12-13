---
title: "Tra nhanh · Đếm cách đạt tổng có giới hạn bằng cửa sổ trượt"
summary: "Dùng một tổng cửa sổ để cập nhật mỗi trạng thái DP trong thời gian hằng số."
grades: [12]
topic: "Đếm cách đạt tổng có giới hạn bằng cửa sổ trượt"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","tổng có giới hạn","sliding window","đếm"]
lesson: "icpc-dp-tong-co-gioi-han-bang-cua-so-truot"
---

## Tra nhanh

- Các biến là số nguyên. Cận u_i và tổng đích S là số nguyên không âm.
- Lớp rỗng có đúng một cách đạt tổng 0.
- Với chặn U, cửa sổ lấy j từ max(0,s−U) đến s.
- Khi s tăng, thêm dp[s] và bỏ dp[s−U−1] nếu có.
- Đọc lớp cũ trong khi ghi lớp mới.
- Chuẩn hóa phần dư sau phép trừ nếu có modulo.

Ôn [bài học](/bai-hoc/icpc-dp-tong-co-gioi-han-bang-cua-so-truot/).
