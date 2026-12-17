---
title: "Tra nhanh – Tự động tế bào Conway"
summary: "Tính từng ô mới từ lưới cũ để mô phỏng các thế hệ một cách đồng thời."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "Conway", "tự động tế bào", "mô phỏng"]
lesson: "tu-dong-te-bao-conway"
---

## Quy tắc B3/S23

- Ô sống: sống tiếp với 2 hoặc 3 hàng xóm sống.
- Ô chết: sống lại với đúng 3 hàng xóm.
- Còn lại: ô chết.
- Mỗi thế hệ mới đọc cùng lưới cũ và ghi sang lưới mới.
- Nêu giả định biên: ngoài lưới chết hay lưới quấn vòng.

Thời gian một thế hệ trên lưới `h × w`: `O(h × w)`.

Ôn [bài Mô phỏng Conway](/bai-hoc/tu-dong-te-bao-conway/).
