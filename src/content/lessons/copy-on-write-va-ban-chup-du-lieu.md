---
title: "Copy-on-write chỉ tạo bản sao khi có thay đổi"
summary: "Theo dõi cách chia sẻ trang hoặc dữ liệu cho tới khi một bên cần ghi."
grades: [11]
topic: "Hệ điều hành: sao chép khi ghi"
keywords: ["lớp 11", "copy-on-write", "snapshot", "bộ nhớ", "tiến trình"]
---

## Mục tiêu

1. Giải thích nhiều bên có thể đọc cùng trang chưa bị sửa.
2. Mô tả thời điểm tạo bản sao riêng sau thao tác ghi.
3. Nhận ra snapshot tiết kiệm lúc đầu nhưng vẫn có chi phí ghi và lưu trữ.

## Kiến thức

Copy-on-write (COW) cho phép hai tiến trình hoặc một bản chụp và dữ liệu gốc cùng tham chiếu vùng chưa thay đổi. Khi một bên ghi, hệ thống tạo bản riêng cho vùng đó rồi mới áp dụng thay đổi. Cách này tránh sao chép toàn bộ dữ liệu ngay cả khi cuối cùng không sửa. Nếu nhiều vùng bị ghi, các bản riêng vẫn tiêu tốn thời gian và bộ nhớ; COW không phải bản sao lưu độc lập trước mọi lỗi.

## Ví dụ

Tiến trình con được tạo từ tiến trình cha với 100 trang. Ban đầu các trang được chia sẻ chỉ đọc; nếu tiến trình con sửa trang 7, hệ thống tạo bản riêng cho trang 7. Các trang khác vẫn chia sẻ cho tới khi có ghi.

## Luyện tập

1. Khi nào hệ thống cần tạo bản sao riêng cho trang đang dùng COW?
2. Nếu cả 100 trang đều bị ghi, COW còn tránh được toàn bộ chi phí sao chép không?

### Đáp án gợi ý

1. Khi một bên định ghi vào vùng đang được chia sẻ.
2. Không; các trang bị ghi cần bản riêng và phát sinh chi phí.

Xem [cheatsheet của bài](/cheatsheet/copy-on-write-va-ban-chup-du-lieu/).

