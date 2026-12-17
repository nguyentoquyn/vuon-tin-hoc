---
title: "Tra nhanh – Đánh dấu đối tượng cần xóa sau mỗi lần cập nhật"
summary: "Tóm tắt quy trình cập nhật rồi dọn đối tượng trong game loop."
grades: [8]
topic: "Vòng đời thực thể trong mô phỏng trò chơi"
keywords: ["lớp 8","game loop","thực thể","đánh dấu xóa"]
lesson: "danh-dau-thuc-the-va-don-dep-sau-luot-cap-nhat"
---

## Tra nhanh
- Duyệt danh sách gốc để cập nhật từng thực thể.
- Đặt cờ chờ xóa khi vật thể hết hạn hoặc ra khỏi màn.
- Không đổi độ dài danh sách khi vòng lặp đang duyệt.
- Kết thúc lượt cập nhật rồi mới lọc cờ chờ xóa.
- Giữ nguyên thứ tự của thực thể còn hoạt động.
- Kiểm thử khi nhiều đối tượng cần dọn cùng lượt.

Ôn [bài học](/bai-hoc/danh-dau-thuc-the-va-don-dep-sau-luot-cap-nhat/).
