---
title: "Đọc khoảng dừng từ nhật ký có mốc bị thiếu"
summary: "Nhận ra khi dữ liệu chưa đủ để tính thời lượng một đoạn và chỉ báo phần có thể kết luận."
grades: [6]
topic: "Nhật ký có mốc thời gian bỏ sót"
keywords: ["lớp 6","nhật ký","thời lượng","mốc bị thiếu"]
---

## Sau bài này

- Ghép thời điểm bắt đầu và kết thúc của cùng một đoạn.
- Báo thiếu mốc khi một đoạn chưa có đủ hai đầu.

## Kiến thức

Một dòng Bắt đầu phải ghép với dòng Kết thúc thuộc cùng lần thực hiện. Đừng lấy mốc của lần sau làm phần cuối của lần trước. Nếu đoạn thứ nhất bị thiếu mốc cuối còn đoạn sau đầy đủ, vẫn có thể tính đoạn sau và đánh dấu riêng phần chưa xác định.

## Ví dụ

Nhật ký chạy thử ghi Lượt 1 bắt đầu 8:00, Lượt 2 bắt đầu 8:20, Lượt 2 kết thúc 8:28. Lượt 2 kéo dài 8 phút. Thời lượng lượt 1 chưa xác định từ ba dòng này.

## Tự luyện

1. Nếu lượt 1 có thêm mốc kết thúc 8:07, tổng thời gian của hai lượt là gì?
2. Vì sao không nói lượt 1 dài 20 phút chỉ vì lượt 2 bắt đầu lúc 8:20?

### Đáp án gợi ý

1. Lượt 1 dài 7 phút và lượt 2 dài 8 phút. Tổng là 15 phút.
2. Mốc bắt đầu lượt 2 không cho biết lượt 1 kết thúc ở đâu. Có thể có thời gian chờ giữa hai lượt.
