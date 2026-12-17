---
title: "Tra nhanh – Dãy con chung dài nhất (LCS)"
summary: "Dùng bảng dp trên hai tiền tố để tìm độ dài LCS mà vẫn giữ thứ tự ký tự."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "LCS", "quy hoạch động", "dãy con"]
lesson: "day-con-chung-dai-nhat-lcs"
---

## Trạng thái và chuyển

- `dp[i][j]`: LCS của `a[:i]` và `b[:j]`.
- Hai ký tự cuối giống nhau: `dp[i][j] = dp[i-1][j-1] + 1`.
- Khác nhau: lấy `max(dp[i-1][j], dp[i][j-1])`.
- Hàng đầu, cột đầu bằng 0.
- Thời gian và bộ nhớ: `O(nm)`.

Ôn [bài Tìm dãy con chung dài nhất bằng quy hoạch động](/bai-hoc/day-con-chung-dai-nhat-lcs/).
