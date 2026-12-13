---
title: "Đặt ràng buộc để dữ liệu hợp lệ"
summary: "Viết điều kiện cho giá trị và mối liên hệ giữa các trường trước khi chấp nhận một bản ghi."
grades: [8]
topic: "Chất lượng và tính hợp lệ của dữ liệu"
keywords: ["lớp 8", "ràng buộc", "dữ liệu hợp lệ", "miền giá trị", "kiểm tra"]
---

## Sau bài này

- Viết được một vài quy tắc hợp lệ cho trường dữ liệu.
- Phân biệt quy tắc riêng của một trường với quy tắc giữa nhiều trường.
- Xử lý giá trị vi phạm bằng cách báo rõ, không tự sửa đoán.

## Dữ liệu cần đúng với ý nghĩa của nó

Một dữ liệu có thể không trống nhưng vẫn vô lý. Nếu trường “số người tham dự” nhận −3, giá trị đó không hợp lệ. Nếu một bản ghi có ngày kết thúc trước ngày bắt đầu, từng ngày riêng lẻ có thể hợp lệ nhưng mối liên hệ giữa chúng sai.

Ràng buộc là quy tắc để kiểm tra dữ liệu trước khi dùng. Quy tắc có thể yêu cầu số nằm trong khoảng, nhãn thuộc một danh sách đã chọn, mã không lặp hoặc hai ngày theo đúng thứ tự. Nếu một giá trị vi phạm, chương trình nên nêu trường nào cần kiểm tra và cho người dùng cơ hội sửa. Không nên tự đổi giá trị thành con số gần nhất nếu không có căn cứ.

## Ví dụ: lịch mượn thiết bị

Một lượt mượn có ngày nhận và ngày trả:

- Ngày nhận phải là một ngày hợp lệ.
- Ngày trả không được trước ngày nhận.
- Số thiết bị mượn phải từ 1 đến 5.
- Tình trạng trả chọn “tốt”, “cần kiểm tra” hoặc “hỏng”.

Nếu số thiết bị là 0, hãy báo “nhập từ 1 đến 5”. Nếu ngày trả trước ngày nhận, báo hai trường cần xem lại thay vì tự đổi thứ tự.

## Luyện tập

Một biểu mẫu ghi nhiệt độ từ −10 đến 45 độ C và tên cảm biến. Đề xuất hai ràng buộc cho nhiệt độ, một ràng buộc cho tên cảm biến và câu báo khi nhiệt độ là 70 độ C.

### Đáp án gợi ý

Nhiệt độ phải là số và nằm trong khoảng −10 đến 45; tên cảm biến không được để trống hoặc phải chọn từ danh sách mã đã có. Có thể báo: “70°C nằm ngoài khoảng đo cho phép; hãy kiểm tra số liệu hoặc cảm biến.”
