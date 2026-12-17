---
title: "Tra nhanh – MVCC – Giao dịch nhìn thấy phiên bản dữ liệu nào?"
summary: "Nhớ phiên bản đọc theo ảnh chụp và giới hạn của MVCC."
grades: [12]
topic: "Đọc nhiều phiên bản trong cơ sở dữ liệu"
keywords: ["lớp 12", "MVCC", "snapshot", "giao dịch"]
lesson: "mvcc-anh-chup-doc"
---

## Tra cứu nhanh

- MVCC giữ nhiều phiên bản thay vì chỉ ghi đè một giá trị đang đọc.
- Một ảnh chụp xác định tầm nhìn của giao dịch đọc.
- Lượt đọc lặp lại có thể tiếp tục thấy phiên bản cũ phù hợp.
- Giao dịch mới thường thấy phiên bản đã hoàn tất trước khi nó bắt đầu.
- Một lần ghi mới không có nghĩa mọi giao dịch đang chạy cùng thấy giá trị đó.
- MVCC không tự giải quyết mọi xung đột giữa các lượt ghi.

Ôn [bài học](/bai-hoc/mvcc-anh-chup-doc/).
