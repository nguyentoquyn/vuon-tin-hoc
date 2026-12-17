---
title: "Tra nhanh – Chọn hoạt động theo thời điểm kết thúc và trả mã gốc"
summary: "Tối đa số hoạt động tương thích, lọc khoảng rỗng và giữ lại ID đầu vào."
grades: [10]
topic: "Lập trình thi đấu · Tham lam lịch hoạt động"
keywords: ["C++17", "tham lam", "lịch hoạt động", "ID gốc", "tie-break"]
lesson: "cp10-greedy-activity-selection"
---

## Tra nhanh

- Bản ghi hợp lệ cần start < end.
- Khoảng nửa mở tương thích khi start sau ≥ end trước.
- Sắp theo (end, start, ID gốc) để phá hòa xác định.
- Bỏ các khoảng start ≥ end.
- Trả ID gốc duy nhất của mỗi hoạt động được chọn.
- Tổng thời gian O(n log n), bộ nhớ O(n).

[Ôn bài chọn hoạt động theo thời điểm kết thúc và trả mã gốc](/bai-hoc/cp10-greedy-activity-selection/)
