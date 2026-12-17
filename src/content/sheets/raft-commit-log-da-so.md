---
title: "Tra nhanh – Raft xác nhận mục nhật ký bằng đa số"
summary: "Ôn leader, term, nhật ký sao chép và ngưỡng đa số."
grades: [12]
topic: "Đồng thuận và sao chép nhật ký"
keywords: ["lớp 12", "Raft", "leader", "log", "đa số"]
lesson: "raft-commit-log-da-so"
---

## Tra cứu nhanh

- Leader nhận cập nhật và gửi mục nhật ký tới các máy trong cụm.
- Term đánh dấu nhiệm kỳ để nhận ra thông điệp từ leader cũ.
- Cần đa số máy lưu mục trước khi coi mục đã cam kết.
- Với năm máy, ngưỡng đa số là ba; với bảy máy là bốn.
- Nhóm nhỏ hơn đa số không thể tự cam kết cập nhật mới.
- Thiếu đa số có thể dừng ghi để tránh hai lịch sử cùng được xác nhận.

Ôn [bài học](/bai-hoc/raft-commit-log-da-so/).
