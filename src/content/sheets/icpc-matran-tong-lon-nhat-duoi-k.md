---
title: "Tra nhanh – Tìm hình chữ nhật có tổng lớn nhất không vượt K"
summary: "Nén giữa hai hàng rồi tìm cặp tổng tiền tố bằng tập có thứ tự."
grades: [12]
topic: "Tìm hình chữ nhật có tổng lớn nhất không vượt K"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","maximum submatrix","ordered prefix"]
lesson: "icpc-matran-tong-lon-nhat-duoi-k"
---

## Tra nhanh

- Xoay vai trò hàng cột để viền ngắn.
- Nén tổng theo từng cột.
- Tiền tố cần Q≥P−K.
- Chọn Q nhỏ nhất từ lower_bound.
- Chèn P sau khi hỏi.
- Ghi riêng trạng thái không có hình hợp lệ.

Ôn [bài học](/bai-hoc/icpc-matran-tong-lon-nhat-duoi-k/).
