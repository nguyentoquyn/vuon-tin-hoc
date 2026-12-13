---
title: "Phát hiện dữ liệu trùng và ô còn thiếu"
summary: "Rà bảng dữ liệu trước khi đếm để không tính lặp hoặc tự điền điều chưa biết."
grades: [6]
topic: "Chất lượng dữ liệu cơ bản"
keywords: ["lớp 6", "dữ liệu trùng", "ô trống", "bảng dữ liệu"]
---

## Sau bài này

- Tìm dòng có thể bị nhập lặp.
- Phân biệt ô trống với giá trị bằng 0.
- Ghi chú cách xử lý dữ liệu thiếu thay vì đoán.

## Bảng sạch không phải bảng không có ô trống

Một bảng có thể lặp một câu trả lời do bấm gửi hai lần hoặc thiếu giá trị vì người tham gia bỏ qua câu hỏi. Ô trống không đồng nghĩa với 0: không ghi thời gian chạy không có nghĩa là chạy 0 phút. Trước khi đếm, kiểm tra khóa nhận biết dòng hoặc so sánh thông tin để tìm bản ghi trùng.

Nếu một ô thiếu, có thể giữ trạng thái “chưa trả lời”, bỏ dòng khỏi phép tính cần cột đó hoặc hỏi lại khi được phép. Không tự đoán rồi ghi như dữ liệu thật. Nếu loại dòng, ghi rõ số dòng bị loại và lý do.

## Thực hành

Bảng có 12 dòng phản hồi. Hai dòng giống hệt nhau do cùng một người bấm gửi hai lần; một dòng thiếu thời lượng. Nhóm muốn tính thời lượng trung bình. Em cần làm gì?

### Đáp án gợi ý

Kiểm tra và xử lý bản gửi lặp theo quy tắc đã thống nhất. Dòng thiếu thời lượng không thể dùng trực tiếp để tính trung bình; ghi nhận là thiếu và báo số dòng không được tính, không thay bằng 0.
