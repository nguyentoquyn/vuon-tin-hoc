---
title: "Khóa công khai và chữ ký số"
summary: "Phân biệt mã hóa để giữ bí mật với chữ ký để kiểm tra nguồn gửi và dữ liệu."
grades: [12]
topic: "An toàn thông tin: mã hóa khóa công khai"
keywords: ["lớp 12", "khóa công khai", "khóa riêng", "mã hóa", "chữ ký số"]
---

## Sau bài này

- Phân biệt mục tiêu giữ bí mật với mục tiêu xác nhận nguồn gửi.
- Mô tả vai trò khác nhau của khóa công khai và khóa riêng.
- Nêu được vì sao chữ ký số không làm nội dung trở nên bí mật.

## Một cặp khóa, hai mục tiêu

Trong cách mã hóa khóa công khai, mỗi người có một **khóa công khai** có thể chia sẻ và một **khóa riêng** cần giữ bí mật. Hai khóa liên hệ toán học với nhau nhưng không thể thực tế suy ra khóa riêng chỉ từ khóa công khai nếu dùng hệ thống an toàn và đúng cách.

### Gửi thông tin bí mật

Nếu An muốn gửi nội dung bí mật cho Bình, An mã hóa nội dung bằng **khóa công khai của Bình**. Chỉ khóa riêng tương ứng của Bình mới giải mã được nội dung đó. Khóa công khai giống khe khóa để mọi người bỏ thư vào; khóa riêng là chìa để mở thư.

### Kiểm tra người gửi và nội dung

Chữ ký số giải quyết mục tiêu khác. Người gửi dùng **khóa riêng của mình** để ký dữ liệu; thực tế, giao thức thường ký giá trị băm của dữ liệu. Người nhận dùng **khóa công khai của người gửi** để kiểm tra chữ ký. Với thuật toán an toàn, dữ liệu bị đổi thường làm việc kiểm tra thất bại. Nếu chữ ký hợp lệ và khóa công khai đã được xác nhận thuộc người gửi, ta có căn cứ rằng người giữ khóa riêng đã ký.

Chữ ký số **không mã hóa nội dung**: người khác vẫn có thể đọc thông tin nếu nó không được mã hóa riêng. Cũng cần xác minh khóa công khai thuộc đúng người; nếu bị kẻ khác tráo khóa, việc kiểm tra danh tính sẽ không đáng tin. Trong thực tế, giao thức mật mã dùng thuật toán và thư viện đã được kiểm chứng, không tự thiết kế phép mã hóa.

## Luyện tập: chọn đúng khóa

An muốn gửi một tệp chỉ Bình đọc được. Sau đó Bình cần kiểm tra tệp có đúng do An gửi và chưa bị sửa. Với mỗi việc, nêu khóa nào dùng để mã hóa/giải mã hoặc ký/kiểm tra chữ ký.

### Đáp án gợi ý

- Giữ bí mật: An mã hóa bằng khóa công khai của Bình; Bình giải mã bằng khóa riêng của mình.
- Xác nhận nguồn gửi/toàn vẹn: An ký bằng khóa riêng của An; Bình xác minh bằng khóa công khai đã xác nhận thuộc An.
- Có thể dùng cả hai mục tiêu cùng lúc; chữ ký riêng không làm tệp bí mật.
