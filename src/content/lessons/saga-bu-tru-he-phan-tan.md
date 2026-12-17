---
title: "Saga – Hoàn tác từng bước trong giao dịch phân tán"
summary: "Chia quy trình nhiều dịch vụ thành bước nhỏ và xác định cách bù khi một bước thất bại."
grades: [12]
topic: "Thiết kế quy trình nhiều dịch vụ"
keywords: ["lớp 12", "Saga", "hệ phân tán", "compensation", "phục hồi"]
---

## Mục tiêu

- Biểu diễn một quy trình dịch vụ thành các bước đã hoàn tất.
- Gắn một hành động bù cho bước có thể đảo ngược khi bước sau thất bại.
- Giải thích vì sao hành động bù không luôn xóa được mọi tác dụng bên ngoài.

## Hoàn tác theo nghiệp vụ

Saga tổ chức quy trình dài thành nhiều giao dịch cục bộ, mỗi giao dịch hoàn tất riêng. Nếu bước sau thất bại, hệ thống gọi các hành động bù tương ứng để đưa nghiệp vụ về trạng thái chấp nhận được. Việc bù được thiết kế theo ý nghĩa nghiệp vụ, không phải lúc nào cũng hoàn nguyên chính xác mọi sự kiện.

Ví dụ, có thể hoàn tiền sau khi thanh toán nhưng không thể khiến người nhận quên một email đã gửi. Vì vậy nên đặt bước khó đảo ngược ở cuối, dùng khóa chống thực hiện trùng và ghi trạng thái từng bước để nhân viên hỗ trợ biết quy trình đang ở đâu.

## Ví dụ

Một quy trình đặt chỗ gồm giữ ghế → thu tiền → gửi vé. Nếu thu tiền lỗi, hệ thống thả ghế. Nếu gửi vé lỗi sau khi thu tiền, quy trình có thể hoàn tiền rồi thả ghế. Mỗi hành động bù cần được thử độc lập và có thể chạy lại an toàn.

## Luyện tập

1. Quy trình đặt phòng → thu tiền → gửi xác nhận; gửi xác nhận thất bại. Nêu một chuỗi bù hợp lý theo thứ tự ngược.
2. Vì sao gửi thư thông báo cho người dùng không thể luôn được coi là thao tác hoàn tác được?

## Đáp án gợi ý

1. Hoàn tiền, rồi hủy đặt phòng hoặc giải phóng phòng; ghi lại kết quả của từng bước.
2. Thư có thể đã được nhận hoặc lưu ở nơi khác; không thể bảo đảm xóa mọi bản sao sau khi gửi.

Xem [cheatsheet của bài](/cheatsheet/saga-bu-tru-he-phan-tan/).
