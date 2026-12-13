---
title: "Thử lại thao tác với số lần giới hạn"
summary: "Lập quy tắc thử lại khi gặp lỗi tạm thời và xác định khi nào phải dừng."
grades: [6]
topic: "Thuật toán giới hạn số lần thử"
keywords: ["lớp 6","thử lại","giới hạn","điều kiện dừng"]
---

## Sau bài này

- Tách điều kiện dừng thành công và dừng vì hết lượt.
- Phân biệt lỗi có thể thử lại với đầu vào cần được sửa.

## Kiến thức

Ghi số lượt đã thực hiện và số lượt tối đa. Mỗi lần gọi thao tác tính là một lượt, kể cả lần đầu tiên. Sau mỗi lượt, đọc kết quả. Nếu thành công, kết thúc. Nếu thông báo lỗi nói đầu vào không hợp lệ, hãy chỉnh đầu vào. Chỉ thử lại khi quy tắc cho phép và vẫn còn lượt, ví dụ lỗi bận trong mô hình.

## Ví dụ

Một trạm lấy số thứ tự mô phỏng cho phép tối đa 3 lượt. Kết quả lần lượt là Bận, Bận, Đã nhận số. Chương trình dừng thành công ở lượt 3. Nó không thực hiện thêm lượt dự phòng.

## Tự luyện

1. Tối đa 2 lượt. Kết quả lượt 1 là Bận, lượt 2 cũng Bận. Có gọi lượt 3 không?
2. Lượt 1 báo Mã lớp không hợp lệ. Có nên gửi lại nguyên mã hai lần còn lại không?

### Đáp án gợi ý

1. Không. Số lượt đã dùng bằng 2. Hệ thống báo chưa lấy được số và cho người dùng chọn bước khác.
2. Không. Đọc lại hướng dẫn và sửa mã trước khi bắt đầu lần thử mới.
