---
title: "Đóng gói dự án Python thành wheel để phân phối"
summary: "Phân biệt mã nguồn dự án với gói wheel có thể cài trong một môi trường Python khác."
grades: [10]
topic: "Đóng gói và phân phối phần mềm Python"
keywords: ["lớp 10","Python","wheel","gói phân phối","pyproject.toml","build"]
---

## Mục tiêu

- Phân biệt thư mục mã nguồn với một gói phân phối đã xây dựng.
- Nêu vai trò của metadata và cấu hình dự án khi đóng gói.
- Kiểm tra gói trong môi trường sạch trước khi chia sẻ.

## Giải thích

Một dự án Python có thể chạy trong thư mục làm việc nhưng chưa chắc cài được như một gói. **Wheel** là định dạng gói phân phối đã xây dựng, thường có đuôi .whl. Nó chứa mô-đun và metadata để công cụ cài đặt biết tên, phiên bản và yêu cầu phụ thuộc.

Cấu hình dự án thường khai báo metadata và cách xây dựng trong pyproject.toml. Sau khi tạo wheel, hãy cài nó trong một môi trường ảo mới và thử nhập mô-đun từ ngoài thư mục mã nguồn. Cách đó giúp phát hiện tệp bị bỏ quên hoặc phụ thuộc chỉ có trên máy người viết. Kiểm tra nội dung gói trước khi chia sẻ; không đóng gói bí mật, dữ liệu riêng hay tệp sinh ra không cần thiết.

## Ví dụ

Cấu trúc đơn giản:

~~~text
pyproject.toml
src/
  lichhoc/
    __init__.py
    tinh_diem.py
~~~

Quy trình khái quát: cài công cụ build đã chọn, tạo wheel từ cấu hình dự án, tạo môi trường ảo mới, cài wheel và thử import lichhoc. Tên backend và lệnh cụ thể phụ thuộc dự án.

## Luyện tập

1. Vì sao thử gói trong môi trường sạch hữu ích hơn chỉ chạy mã trong thư mục nguồn?
2. Wheel chứa loại thông tin nào ngoài mã mô-đun?
3. Nêu một loại tệp không nên đưa vào gói để chia sẻ.

## Đáp án gợi ý

1. Môi trường sạch kiểm tra gói có đủ tệp và khai báo phụ thuộc, thay vì vô tình dùng tệp có sẵn trên máy người viết.
2. Metadata như tên, phiên bản và phụ thuộc.
3. Mật khẩu, khóa dịch vụ, dữ liệu cá nhân hoặc bộ nhớ đệm cục bộ.

