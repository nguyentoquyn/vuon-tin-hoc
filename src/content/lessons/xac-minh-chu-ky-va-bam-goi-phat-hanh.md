---
title: "Xác minh bản phát hành bằng chữ ký và mã băm tệp"
summary: "Kiểm tra danh tính ký bản kê, rồi đối chiếu mã băm của gói nhận được với bản kê đã xác minh."
grades: [12]
topic: "Tính toàn vẹn của bản phát hành phần mềm"
keywords: ["lớp 12", "chữ ký số", "mã băm", "manifest", "bản phát hành"]
---

## Mục tiêu

- Giải thích mối liên hệ giữa gói phát hành, bản kê và chữ ký.
- Xác minh chữ ký theo khóa hoặc danh tính đã được xác thực.
- Nhận diện tình huống bản kê đúng nhưng gói đã tải sai.

## Giải thích

Nhóm phát hành có thể tạo bản kê gồm tên, phiên bản và mã băm của từng tệp rồi ký bản kê. Người nhận xác minh chữ ký bằng khóa hoặc danh tính phát hành đã được xác thực qua kênh tin cậy. Sau đó tính mã băm của tệp đã nhận và so đủ giá trị với bản kê đã xác minh.

Hai bước bảo vệ các mối liên hệ khác nhau. Chữ ký gắn bản kê với danh tính ký. Mã băm gắn nội dung gói cụ thể với dòng trong bản kê. Nếu một bước thất bại, giữ trạng thái chưa xác nhận để kiểm tra lại đúng gói và nguồn phát hành. [Tài liệu xác minh chữ ký của Sigstore](https://docs.sigstore.dev/cosign/verifying/verify/).

## Ví dụ

Nhóm câu lạc bộ nhận `ban-do-xuong.zip` phiên bản `0.6` và bản kê có chữ ký. Chữ ký của bản kê khớp danh tính do trường xác nhận. Khi tính lại mã băm của gói, kết quả khác giá trị trên dòng `0.6`. Nhóm ghi lỗi đối chiếu gói và kiểm tra xem đã lấy đúng tệp của phiên bản đó chưa.

## Luyện tập

1. Nếu gói khớp mã băm nhưng bản kê dùng danh tính ký chưa được xác thực, điều gì còn thiếu?
2. Nếu tải đúng tên tệp nhưng từ phiên bản `0.5`, phép so nào dự kiến phát hiện sai?

## Đáp án gợi ý

1. Còn thiếu bằng chứng bản kê đến từ người hoặc hệ thống phát hành mà đơn vị tin cậy.
2. So mã băm của tệp với dòng phiên bản `0.6` trong bản kê đã xác minh sẽ phát hiện nội dung khác nếu hai gói có dữ liệu khác nhau.

Xem [cheatsheet của bài](/cheatsheet/xac-minh-chu-ky-va-bam-goi-phat-hanh/).
