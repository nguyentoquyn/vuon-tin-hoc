---
title: "Commit hai pha cho giao dịch phân tán"
summary: "Theo dõi các phiếu chuẩn bị và quyết định commit chung của nhiều dịch vụ."
grades: [12]
topic: "Phối hợp giao dịch giữa nhiều hệ thống"
keywords: ["lớp 12", "two-phase commit", "2PC", "prepare", "commit"]
---

## Mục tiêu

- Phân biệt pha chuẩn bị với pha quyết định cuối.
- Đọc vai trò của điều phối viên và các bên tham gia.
- Nhận ra giao dịch có thể phải chờ nếu điều phối viên gặp lỗi sau khi các bên đã chuẩn bị.

## Chuẩn bị trước khi cùng xác nhận

Commit hai pha (2PC) phối hợp một thao tác cần cập nhật ở nhiều hệ thống. Ở pha chuẩn bị, điều phối viên hỏi từng bên liệu họ có thể thực hiện và giữ tài nguyên cần thiết không. Nếu tất cả trả lời sẵn sàng, điều phối viên gửi quyết định commit. Nếu có bên từ chối, quyết định là hủy.

Các bên cần ghi nhớ phiếu và trạng thái giao dịch để phục hồi sau lỗi. Nếu điều phối viên mất liên lạc đúng lúc các bên đã chuẩn bị, một bên có thể chưa biết phải commit hay hủy và phải chờ thông tin. Vì thế, 2PC tạo quyết định thống nhất trong mô hình giả định nhưng có thể làm tài nguyên bị giữ khi lỗi mạng kéo dài.

## Ví dụ

Đặt vé cần giữ ghế ở dịch vụ phòng vé và trừ tiền ở dịch vụ thanh toán. Hai bên cùng trả lời READY; điều phối viên ghi quyết định COMMIT rồi gửi cho cả hai. Nếu thanh toán trả NO ở pha chuẩn bị, điều phối viên gửi ABORT và ghế được giải phóng.

## Luyện tập

1. Hai bên tham gia đều sẵn sàng. Điều phối viên quyết định gì để hoàn tất giao dịch?
2. Vì sao một dịch vụ đã trả lời READY có thể vẫn phải đợi khi điều phối viên biến mất?

## Đáp án gợi ý

1. Gửi quyết định COMMIT tới các bên tham gia.
2. Dịch vụ chưa biết quyết định cuối là commit hay hủy; cần phục hồi liên lạc hoặc đọc nhật ký theo giao thức.

Xem [cheatsheet của bài](/cheatsheet/commit-hai-pha/).
