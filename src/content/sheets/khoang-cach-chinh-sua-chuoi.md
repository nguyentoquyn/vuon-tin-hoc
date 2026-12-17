---
title: "Tra nhanh – Khoảng cách chỉnh sửa chuỗi (Edit Distance)"
summary: "Lấy nhỏ nhất giữa xóa, chèn và thay ký tự bằng bảng quy hoạch động hai tiền tố."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "Levenshtein", "chuỗi", "quy hoạch động"]
lesson: "khoang-cach-chinh-sua-chuoi"
---

## Trạng thái

`dp[i][j]`: số thao tác ít nhất để đổi `a[:i]` thành `b[:j]`.

- Hàng đầu: `dp[0][j] = j` (chèn).
- Cột đầu: `dp[i][0] = i` (xóa).
- Ký tự giống nhau: lấy `dp[i-1][j-1]`.
- Khác nhau: `1 + min(xóa, chèn, thay)`.
- Thời gian/bộ nhớ: `O(nm)` với bảng đầy đủ.

Ôn [bài Khoảng cách chỉnh sửa](/bai-hoc/khoang-cach-chinh-sua-chuoi/).
