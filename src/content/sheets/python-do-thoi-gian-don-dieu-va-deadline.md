---
title: "Tra nhanh – Đặt thời hạn chung cho nhiều bước xử lý trong Python"
summary: "Tính mốc hết hạn một lần rồi trừ thời điểm hiện tại trước mỗi bước."
grades: [12]
topic: "Lập trình Python và độ tin cậy phần mềm"
keywords: ["lớp 12","Python","monotonic","deadline","timeout","ngân sách thời gian"]
lesson: "python-do-thoi-gian-don-dieu-va-deadline"
---

## Tính ngân sách còn lại

- **monotonic** dùng để đo khoảng thời gian.
- **Hạn chót** bằng giá trị đồng hồ lúc đầu cộng tổng giới hạn.
- **Phần còn lại** bằng hạn chót trừ giá trị đồng hồ hiện tại.
- **Hết hạn** khi phần còn lại nhỏ hơn hoặc bằng 0.
- **Mỗi bước** nhận phần thời gian còn lại của cùng hạn chót.
- **Hỗ trợ timeout** tại từng bước quyết định việc có thể ngắt chờ đúng hạn.

Ôn [bài học đầy đủ](/bai-hoc/python-do-thoi-gian-don-dieu-va-deadline/).
