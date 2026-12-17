---
title: "Tra nhanh – Độ chính xác top-k"
summary: "Đếm lần nhãn thật xuất hiện trong k gợi ý đầu rồi chia cho số mẫu."
grades: [12]
topic: "Đánh giá dự đoán phân loại có xếp hạng"
keywords: ["lớp 12", "top-k", "độ chính xác", "xếp hạng", "phân loại"]
lesson: "ai-do-do-chinh-xac-top-k"
---

## Tra nhanh

- Mỗi mẫu của bài có một nhãn thật.
- Sắp nhãn dự đoán theo điểm từ cao xuống thấp.
- Dùng quy tắc ổn định khi bằng điểm.
- Đánh dấu đúng nếu thứ hạng nhãn thật không vượt `k`.
- Chia số lần đúng cho tổng số mẫu.
- Khi so mô hình, dùng cùng tập, cùng `k` và cùng quy tắc xếp hạng.

Ôn [bài học](/bai-hoc/ai-do-do-chinh-xac-top-k/).
