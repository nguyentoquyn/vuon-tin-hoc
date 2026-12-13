---
title: "CDC bắt thay đổi từ cơ sở dữ liệu"
summary: "Chuyển phần chèn, sửa, xóa sang hệ thống khác mà không quét lại toàn bộ bảng mỗi lần."
grades: [12]
topic: "Đồng bộ dữ liệu tăng dần"
keywords: ["lớp 12", "CDC", "change data capture", "log", "đồng bộ"]
---

## Mục tiêu

- Phân biệt đồng bộ toàn bảng với đọc các thay đổi phát sinh.
- Nêu thông tin cần giữ để tiếp tục đọc log từ vị trí đã xử lý.
- Xử lý việc một thay đổi có thể được gửi lại khi tiến trình gặp lỗi.

## Đọc phần mới thay vì quét lại tất cả

Change Data Capture (CDC) ghi nhận các hàng được chèn, sửa hoặc xóa trong cơ sở dữ liệu. Một cách thường dùng là đọc log giao dịch; một cách khác là trigger ghi thay đổi vào bảng phụ. CDC có thể gửi bản ghi tăng dần tới kho phân tích hoặc dịch vụ khác.

Khi khởi tạo, hệ thống thường cần ảnh chụp dữ liệu hiện có rồi tiếp tục từ vị trí log tương ứng, nếu không có thể bỏ sót hoặc lặp dữ liệu. Mỗi thay đổi nên có khóa, loại thao tác và vị trí thứ tự. Sau lỗi, bản ghi có thể được gửi lại; bên nhận cần xử lý lặp an toàn.

## Ví dụ

Kho báo cáo có 10 triệu hồ sơ. Mỗi đêm quét lại cả bảng tốn nhiều công. CDC có thể gửi thay đổi kể từ vị trí log L5000: hồ sơ 17 được sửa, hồ sơ 22 bị xóa. Kho báo cáo áp dụng các thay đổi này và lưu vị trí đã xử lý để tiếp tục sau lần chạy.

## Luyện tập

1. Một hồ sơ bị xóa. Vì sao CDC cần giữ loại thao tác xóa thay vì chỉ phát lại giá trị hiện tại?
2. Bộ tiêu thụ xử lý thay đổi rồi dừng trước khi lưu vị trí log. Khi khởi động lại, điều gì có thể xảy ra?

## Đáp án gợi ý

1. Hệ đích cần biết phải xóa bản ghi tương ứng; giá trị hiện tại không còn để đọc từ bảng nguồn.
2. Thay đổi có thể được gửi lại, nên bên nhận cần chống áp dụng trùng hoặc ghi nhận kết quả cùng vị trí một cách an toàn.

Xem [cheatsheet của bài](/cheatsheet/cdc-bat-thay-doi-tu-co-so-du-lieu/).
