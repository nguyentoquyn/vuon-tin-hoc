---
title: "Gom lượt cập nhật điểm theo mã người chơi"
summary: "Tính điểm cuối từ các dòng cộng và trừ, giữ riêng mã chưa mở điểm."
grades: [7]
topic: "Cộng biến động vào bảng điểm theo mã"
keywords: ["lớp 7","cập nhật","nhật ký điểm","mã người chơi"]
---

## Sau bài này

- Dùng mã làm khóa để cập nhật đúng điểm.
- Xử lý lượt điều chỉnh cho mã chưa có trong bảng đầu.

## Kiến thức

Đọc điểm ban đầu theo mã. Lần lượt áp dụng số thay đổi có dấu cho đúng mã. Hai bạn trùng tên có thể dùng hai mã, nên không gộp theo tên. Nếu mã chưa có và quy tắc yêu cầu có điểm mở đầu, đưa dòng vào danh sách kiểm tra.

## Ví dụ

Mã M1 có 5 và M2 có 8. Dòng cập nhật là M1 +2, M2 −1, M1 −3. Điểm cuối lần lượt là 4 và 7.

## Tự luyện

1. Dòng M3 +2 xuất hiện nhưng bảng không có điểm mở cho M3. Em làm gì theo quy tắc?
2. Hai dòng M1 +4 và M1 −4 làm điểm tổng thay đổi bao nhiêu?

### Đáp án gợi ý

1. Ghi dòng vào danh sách kiểm tra và hỏi lại điểm mở. Không tự cộng vào người có tên giống.
2. Thay đổi ròng bằng 0. Hai dòng vẫn có ích nếu cần truy nguyên lịch sử.
