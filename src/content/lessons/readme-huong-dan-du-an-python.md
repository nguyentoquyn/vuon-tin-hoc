---
title: "Viết README để người khác chạy lại dự án"
summary: "Ghi mục đích, điều kiện, cách cài đặt và lệnh chạy để người mới có thể bắt đầu dự án đúng cách."
grades: [10]
topic: "Tài liệu hướng dẫn dự án phần mềm"
keywords: ["lớp 10","README","tài liệu dự án","Python","cài đặt","hướng dẫn chạy"]
---

## Mục tiêu

- Chọn thông tin tối thiểu để người mới hiểu dự án.
- Viết hướng dẫn cài đặt và chạy theo đúng thứ tự.
- Nêu nơi đặt dữ liệu mẫu và cách báo lỗi mà không lộ bí mật.

## Giải thích

README là trang giới thiệu nằm trong kho mã nguồn. Nó giúp người đọc trả lời nhanh: dự án làm gì, cần phiên bản công cụ nào, bắt đầu từ đâu và kết quả mong đợi là gì. Hướng dẫn nên dùng các lệnh chính xác, ghi rõ thư mục chạy lệnh và phân biệt bước cài môi trường với bước chạy chương trình.

Một README tốt không cần kể mọi chi tiết thiết kế. Có thể liên kết tới tài liệu sâu hơn, ghi giới hạn đã biết và cách liên hệ nhóm. Không ghi mật khẩu, khóa API hay thông tin cá nhân thật. Hướng dẫn cần được thử lại sau khi cấu trúc thư mục hoặc cách cài đặt đổi.

## Ví dụ

~~~markdown
# Bộ đếm sách đọc

Ứng dụng lưu số trang đã đọc mỗi ngày.

## Yêu cầu
- Python 3.11

## Cài đặt
Tạo môi trường ảo rồi cài dự án theo hướng dẫn trong pyproject.toml.

## Chạy
python -m doc_sach

## Dữ liệu
Bắt đầu bằng tệp mẫu data/demo.json.
~~~

Tên lệnh và phiên bản trong tài liệu phải khớp cấu hình hiện có của dự án.

## Luyện tập

Một bạn tải dự án nhưng không biết cần Python bản nào và lệnh nào để chạy. Nêu ba mục nên bổ sung vào README.

## Đáp án gợi ý

Phiên bản Python yêu cầu; các bước chuẩn bị môi trường/cài đặt; lệnh chạy và vị trí thư mục cần đứng; kèm kết quả mong đợi hoặc lỗi thường gặp.

