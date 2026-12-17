---
title: "Tra nhanh – Dãy con tăng dài nhất (LIS)"
summary: "Tính độ dài dãy con tăng kết thúc tại từng vị trí rồi lấy giá trị lớn nhất."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "LIS", "quy hoạch động", "dãy con"]
lesson: "day-con-tang-dai-nhat"
---

## Công thức

- `dp[i]`: độ dài tốt nhất kết thúc tại `i`.
- Khởi tạo `dp[i] = 1`.
- Với mọi `j < i`, nếu `ds[j] < ds[i]`, xét `dp[j] + 1`.
- Kết quả là `max(dp)`; dãy rỗng trả `0`.

Điều kiện `<` yêu cầu tăng nghiêm ngặt; dùng `<=` nếu đề cho phép bằng nhau. Bản hai vòng lặp: `O(n²)` thời gian, `O(n)` bộ nhớ.

Ôn [bài Dãy con tăng dài nhất](/bai-hoc/day-con-tang-dai-nhat/).
