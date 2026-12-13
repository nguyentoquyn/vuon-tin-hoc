---
title: "DMA chuyển dữ liệu mà CPU không chép từng byte"
summary: "Mô tả cách bộ điều khiển thiết bị chuyển một khối dữ liệu qua RAM rồi báo hoàn tất."
grades: [11]
topic: "Kiến trúc máy tính: truy cập bộ nhớ trực tiếp"
keywords: ["lớp 11", "DMA", "CPU", "RAM", "thiết bị vào ra"]
---

## Mục tiêu

1. Phân biệt CPU chép từng byte với bộ điều khiển DMA chuyển khối.
2. Nêu vai trò CPU khi cấu hình thao tác và nhận thông báo hoàn tất.
3. Giải thích DMA vẫn cần phối hợp quyền truy cập bộ nhớ.

## Kiến thức

Khi đọc tệp lớn hoặc nhận dữ liệu từ thiết bị, CPU có thể phải chép từng byte nếu hệ thống không hỗ trợ cách khác. Với DMA, CPU cấu hình địa chỉ nguồn/đích, kích thước và hướng truyền; bộ điều khiển DMA chuyển khối dữ liệu giữa thiết bị và RAM. CPU làm công việc khác trong lúc chờ, rồi nhận ngắt hoặc kiểm tra trạng thái khi truyền xong. DMA không có nghĩa thiết bị được phép ghi tùy ý vào mọi vùng nhớ; hệ thống phải kiểm tra và đồng bộ dữ liệu.

## Ví dụ

Bộ điều khiển mạng nhận một khối 4 kB. CPU cung cấp vùng đệm hợp lệ và độ dài; DMA đưa dữ liệu vào vùng đó, sau đó báo hoàn tất để chương trình xử lý gói.

## Luyện tập

1. Trong DMA, CPU thường làm gì trước khi khối truyền bắt đầu?
2. Vì sao sau khi DMA ghi xong, chương trình vẫn cần biết vùng nhớ nào vừa được cập nhật?

### Đáp án gợi ý

1. Cấu hình địa chỉ, kích thước và hướng truyền, rồi tiếp tục công việc khác.
2. Để đọc đúng dữ liệu mới và tránh dùng trạng thái cũ hoặc vùng đệm không phù hợp.

Xem [cheatsheet của bài](/cheatsheet/dma-chuyen-du-lieu-giua-thiet-bi-va-bo-nho/).

