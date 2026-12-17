---
title: "Tra nhanh – Kiểm thử thời hạn bằng đồng hồ giả lập trong Python"
summary: "Giữ chung một nguồn thời gian và chủ động đặt thời điểm giả trong kiểm thử."
grades: [11]
topic: "Kiểm thử và thiết kế phần mềm"
keywords: ["lớp 11","Python","đồng hồ giả","kiểm thử","thời hạn","monotonic"]
lesson: "python-truyen-dong-ho-de-kiem-thu"
---

## Kiểm tra thời hạn có kiểm soát

- **Nguồn thời gian** nên truyền vào nơi tính thời hạn.
- **Đồng hồ đơn điệu** thích hợp cho khoảng thời gian trong chương trình thật.
- **Đồng hồ giả** trả giá trị do ca kiểm thử đặt.
- **Mốc hết hạn** được tính một lần từ lúc bắt đầu và giới hạn.
- **Biên đúng hạn** cần được thử với quy tắc `>=` hoặc `>` đã thống nhất.
- **Các lần đọc** phải dùng cùng nguồn thời gian để phép so sánh có nghĩa.

Ôn [bài học đầy đủ](/bai-hoc/python-truyen-dong-ho-de-kiem-thu/).
