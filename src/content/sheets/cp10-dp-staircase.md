---
title: "Tra nhanh – Quy hoạch động đếm cách leo cầu thang"
summary: "Đếm cách lên n bậc khi mỗi lượt đi 1 hoặc 2 bậc bằng trạng thái và công thức truy hồi."
grades: [10]
topic: "Lập trình thi đấu · Quy hoạch động cơ bản"
keywords: ["C++17", "quy hoạch động", "DP một chiều", "truy hồi", "cầu thang"]
lesson: "cp10-dp-staircase"
---

## Tra nhanh

- Đặt `dp[i]` là số cách lên đúng i bậc.
- Cơ sở `dp[0] = 1` đại diện dãy bước rỗng.
- Mỗi bước cuối dài 1 hoặc 2: cộng hai trạng thái trước.
- Tính tăng dần để trạng thái phụ thuộc đã sẵn sàng.
- Thời gian O(n), bảng đầy đủ dùng O(n) bộ nhớ.
- Kiểm tra tràn số; dùng modulo nếu đề yêu cầu.

[Ôn bài học Quy hoạch động đếm cách leo cầu thang](/bai-hoc/cp10-dp-staircase/)