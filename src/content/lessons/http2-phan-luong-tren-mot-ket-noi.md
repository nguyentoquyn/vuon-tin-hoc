---
title: "HTTP/2 ghép nhiều luồng trên một kết nối"
summary: "Phân biệt các stream đồng thời của HTTP/2 với hàng đợi yêu cầu tuần tự."
grades: [9]
topic: "Ghép luồng dữ liệu trong HTTP/2"
keywords: ["lớp 9","HTTP/2","stream","multiplexing","web"]
---

## Sau bài này
- Mô tả stream là một trao đổi dữ liệu có mã riêng trong kết nối HTTP/2.
- Giải thích vì sao nhiều stream có thể xen kẽ dữ liệu.
- Nhận ra giới hạn khi nhiều stream cùng dùng TCP.

## Nhiều trao đổi trong một kết nối

HTTP/2 chia trao đổi thành các frame có mã stream. Frame từ nhiều yêu cầu có thể xen kẽ trên cùng một kết nối, nên trình duyệt không cần mở một kết nối TCP riêng cho từng tệp. Máy nhận dùng mã stream để ghép đúng phần dữ liệu.

Các stream cùng TCP vẫn chia sẻ đường truyền. Nếu một gói TCP bị mất, TCP có thể chờ truyền lại byte bị thiếu trước khi giao dữ liệu tiếp cho HTTP/2; vì vậy multiplexing không loại bỏ mọi kiểu chờ do mất gói.

## Ví dụ

Trang cần ảnh bìa và tệp kiểu chữ. Hai stream có ID khác nhau có thể gửi frame xen kẽ; trình duyệt ghép mỗi frame vào đúng tài nguyên dựa trên ID.

## Luyện tập
1. Mã stream giúp máy nhận làm gì?
2. HTTP/2 trên TCP có hoàn toàn tránh được việc chờ khi gói bị mất không?

### Đáp án gợi ý
1. Ghép frame vào đúng yêu cầu/trao đổi dữ liệu.
2. Không. TCP vẫn có thể chờ truyền lại byte thiếu trước khi giao dữ liệu tiếp.

Xem [cheatsheet của bài](/cheatsheet/http2-phan-luong-tren-mot-ket-noi/).
