---
title: "Tra nhanh – Liveness Analysis – Xác định biến còn được dùng để cấp phát thanh ghi"
summary: "Ôn khoảng sống và điều kiện dùng chung thanh ghi."
grades: [12]
topic: "Phân tích luồng dữ liệu trong trình biên dịch"
keywords: ["lớp 12", "liveness", "thanh ghi", "compiler"]
lesson: "phan-tich-song-cap-phat-thanh-ghi"
---

## Tra cứu nhanh

- Giá trị sống nếu còn có thể được đọc trước lần gán mới.
- Khoảng sống bắt đầu khi giá trị được tạo và kết thúc ở lần dùng cuối.
- Hai giá trị không còn sống cùng lúc có thể dùng chung thanh ghi.
- Ghi đè trước lần dùng cuối sẽ làm sai phép tính.
- Thiếu thanh ghi có thể khiến giá trị phải spill ra bộ nhớ.
- Nhánh và vòng lặp làm phân tích sống phức tạp hơn.

Ôn [bài học](/bai-hoc/phan-tich-song-cap-phat-thanh-ghi/).
