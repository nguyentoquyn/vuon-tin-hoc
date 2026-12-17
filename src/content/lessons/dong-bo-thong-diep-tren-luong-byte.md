---
title: "Xác định ranh giới thông điệp trong luồng byte"
summary: "Tìm ranh giới thông điệp khi dữ liệu đến như một luồng byte liên tục."
grades: [9]
topic: "Đóng khung dữ liệu trong giao thức ứng dụng"
keywords: ["lớp 9","giao thức","luồng byte","message framing","độ dài thông điệp"]
---

## Mục tiêu

- Giải thích vì sao luồng byte không tự cho biết ranh giới từng thông điệp.
- So sánh dấu phân cách với trường độ dài.
- Chọn cách đóng khung và xử lý trường hợp dữ liệu chứa dấu đặc biệt.

## Giải thích

Một ứng dụng có thể đọc dữ liệu theo từng phần nhỏ. Ranh giới một lần đọc không nhất thiết trùng ranh giới thông điệp do bên kia gửi. Giao thức ứng dụng cần quy ước để bên nhận biết một thông điệp kết thúc ở đâu.

Hai cách thường gặp là **dấu phân cách** (ví dụ mỗi dòng kết thúc bằng newline) và **tiền tố độ dài** (gửi số byte trước nội dung). Dấu phân cách đơn giản, nhưng cần quy tắc escape nếu nội dung cũng chứa dấu đó. Tiền tố độ dài hỗ trợ dữ liệu tùy ý, nhưng bên nhận phải chờ đủ byte và giới hạn độ dài hợp lý. Với UTF-8, độ dài cần ghi rõ là số byte hay số ký tự.

## Ví dụ

Giao thức giả định gửi hai thông điệp dạng độ_dài:nội_dung:

~~~text
4:MEOW5:HELLO
~~~

Bên nhận đọc số 4, bỏ dấu :, lấy đúng 4 byte MEOW, rồi tiếp tục đọc thông điệp kế tiếp. Không được coi mỗi lần recv là một thông điệp hoàn chỉnh.

## Luyện tập

1. Nếu ứng dụng tách thông điệp bằng ký tự |, vấn đề gì xảy ra khi nội dung chứa |?
2. Với cách tiền tố độ dài, bên nhận làm gì nếu mới nhận được một phần nội dung?
3. Vì sao cần giới hạn độ dài thông điệp?

## Đáp án gợi ý

1. Bên nhận có thể hiểu nhầm dấu | trong nội dung là dấu kết thúc.
2. Lưu phần đã nhận và chờ thêm byte cho đủ độ dài đã khai báo.
3. Để tránh cấp phát hoặc chờ một lượng bộ nhớ/thời gian quá lớn do dữ liệu sai.

