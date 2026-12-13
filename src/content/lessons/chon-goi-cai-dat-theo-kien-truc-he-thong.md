---
title: "Chọn gói cài đặt theo kiến trúc hệ thống"
summary: "Đối chiếu nhãn kiến trúc và hệ điều hành trước khi chọn gói chương trình."
grades: [9]
topic: "Tương thích kiến trúc của gói phần mềm"
keywords: ["lớp 9","kiến trúc bộ xử lý","x86-64","ARM64","gói cài đặt"]
---

## Mục tiêu

- Đọc hai thông tin cần đối chiếu ở gói tích hợp phần mềm.
- Giải thích vì sao hai lựa chọn cùng 64 bit vẫn có thể dành cho các máy khác nhau.

## Giải thích

Gói ứng dụng thường ghi hệ điều hành và kiến trúc đích. Kiến trúc cho biết họ lệnh mà bản chương trình được tạo để chạy. `x86-64` và `ARM64` đều là các tên có độ rộng 64 bit, nhưng chỉ thông tin độ rộng chưa xác định họ lệnh. Đọc mục thông tin hệ thống và bảng hỗ trợ trước khi chọn.

Một số hệ thống hỗ trợ chạy chương trình của kiến trúc khác qua lớp tương thích. Điều ấy tùy cấu hình và công cụ. Trong bài, chọn gói khớp trực tiếp thông tin đã cho.

## Ví dụ

Máy mẫu chạy hệ điều hành `Hoa` trên `ARM64`. Danh sách có `Hoa-x86_64`, `Hoa-arm64` và `May-arm64`. Gói `Hoa-arm64` khớp cả tên hệ điều hành lẫn kiến trúc.

## Luyện tập

1. Máy chạy `May` và dùng `ARM64`. Trong ba gói ví dụ chọn gói nào?
2. Nếu một gói chỉ ghi `64-bit`, em còn cần thông tin nào để phân biệt với một gói khác cùng nhãn?

### Đáp án gợi ý

1. `May-arm64`.
2. Cần họ kiến trúc cụ thể và hệ điều hành mà gói hỗ trợ.

Xem [cheatsheet của bài](/cheatsheet/chon-goi-cai-dat-theo-kien-truc-he-thong/).
