---
title: "Tiêm lỗi có kiểm soát để kiểm tra khả năng phục hồi"
summary: "Mô phỏng timeout, mất kết nối hoặc hết dung lượng để thử đường xử lý dự phòng."
grades: [11]
topic: "Kiểm thử khả năng chịu lỗi"
keywords: ["lớp 11", "fault injection", "khả năng phục hồi", "kiểm thử", "timeout"]
---

## Mục tiêu

1. Chọn lỗi đại diện cho phụ thuộc bên ngoài.
2. Đặt trước kết quả mong đợi khi lỗi xuất hiện.
3. Thử trong môi trường kiểm soát và bảo đảm có cách dừng.

## Kiến thức

Một dịch vụ có thể gặp timeout, phản hồi 503, mất kết nối hay hết dung lượng. Kiểm thử tiêm lỗi chủ động tạo tình huống đó để xem chương trình có mất dữ liệu, treo vô hạn hoặc báo sai thành công không. Timeout sau khi gửi yêu cầu không cho biết chắc máy chủ đã ghi dữ liệu hay chưa. Trước khi thử lại, ứng dụng có thể dùng cùng idempotency key cho cùng thao tác hoặc hỏi trạng thái yêu cầu; nếu không, thao tác có thể bị thực hiện hai lần. Thử nghiệm phải có giới hạn, dữ liệu kiểm tra và cách khôi phục; không tạo lỗi trên hệ thống thật khi chưa được phép.

## Ví dụ

Bài nộp được gửi tới dịch vụ lưu trữ. Trong môi trường thử, yêu cầu đầu timeout sau khi máy chủ có thể đã ghi. Giao diện giữ bản nháp và báo “chưa xác nhận lưu”. Khi thử lại, nó gửi cùng idempotency key; máy chủ trả lại kết quả của thao tác trước thay vì tạo bản nộp thứ hai. Nếu dịch vụ không hỗ trợ khóa này, ứng dụng cần truy vấn trạng thái trước khi gửi lại.

## Luyện tập

1. Khi dịch vụ timeout, vì sao giao diện không nên báo “đã lưu” ngay và cũng không nên gửi lặp như một thao tác mới?
2. Nêu hai điều cần chuẩn bị trước một lần tiêm lỗi.

### Đáp án gợi ý

1. Timeout không cho biết máy chủ đã nhận và lưu yêu cầu hay chưa; thử lại bằng yêu cầu mới có thể tạo bản trùng, nên cần cùng idempotency key hoặc kiểm tra trạng thái.
2. Dùng môi trường kiểm thử riêng, đặt giới hạn/thao tác dừng và chuẩn bị dữ liệu khôi phục.

Xem [cheatsheet của bài](/cheatsheet/tiem-loi-de-kiem-tra-kha-nang-phuc-hoi/).

