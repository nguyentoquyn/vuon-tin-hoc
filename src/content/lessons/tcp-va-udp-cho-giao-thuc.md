---
title: "TCP và UDP chọn cách gửi dữ liệu nào?"
summary: "So sánh luồng dữ liệu có kiểm soát của TCP với gói dữ liệu nhẹ của UDP."
grades: [10]
topic: "Giao thức truyền dữ liệu trên mạng"
keywords: ["lớp 10", "TCP", "UDP", "giao thức", "mạng máy tính"]
---

## Sau bài này

- Phân biệt mục tiêu của TCP và UDP ở tầng vận chuyển.
- Chọn giao thức phù hợp với yêu cầu ứng dụng trong ví dụ đơn giản.
- Hiểu rằng cả hai đều cần địa chỉ cổng để chuyển dữ liệu tới ứng dụng.

## Hai cách trao đổi, hai sự đánh đổi

**TCP** tạo kết nối logic và cung cấp luồng byte có thứ tự; nó dùng cơ chế xác nhận và truyền lại để hỗ trợ việc giao dữ liệu đầy đủ. Điều này phù hợp với nhiều hoạt động cần dữ liệu đúng thứ tự như tải trang hoặc truyền tệp.

**UDP** gửi từng gói dữ liệu độc lập mà không tự đảm bảo giao nhận hay thứ tự. Ứng dụng có thể chọn UDP khi độ trễ thấp hoặc việc mất một vài gói chấp nhận được, chẳng hạn một số ứng dụng thoại trực tiếp. Nếu ứng dụng cần độ tin cậy, nó phải tự bổ sung cơ chế phù hợp. UDP không tự động nhanh hơn trong mọi trường hợp; chất lượng còn phụ thuộc mạng và ứng dụng.

## Ví dụ

Khi tải một tệp, thiếu một phần dữ liệu có thể làm tệp hỏng, nên TCP thường phù hợp. Trong cuộc gọi video, một khung hình cũ đến muộn có thể ít hữu ích hơn khung mới, nên ứng dụng thời gian thực có thể chọn UDP và tự xử lý mất gói.

## Thực hành: chọn theo yêu cầu

Chọn TCP hoặc UDP cho mỗi trường hợp và nêu lý do:

1. Tải tệp bài tập cần đủ từng byte.
2. Gửi vị trí nhân vật mới trong trò chơi thời gian thực, ưu tiên cập nhật nhanh.

### Đáp án gợi ý

1. TCP thường phù hợp vì hỗ trợ luồng dữ liệu có thứ tự và truyền lại phần thiếu.
2. UDP có thể phù hợp vì bản cập nhật mới có thể hữu ích hơn gói cũ đến muộn; trò chơi vẫn cần tự xử lý gói bị mất nếu cần.
