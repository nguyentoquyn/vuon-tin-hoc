---
title: "FPGA đổi cấu trúc phần cứng theo mạch được cấu hình"
summary: "So sánh logic lập trình lại trên FPGA với bộ xử lý chạy chuỗi lệnh tổng quát."
grades: [11]
topic: "Phần cứng lập trình được và bộ xử lý"
keywords: ["lớp 11", "FPGA", "CPU", "logic số", "tăng tốc phần cứng"]
---

## Mục tiêu

1. Mô tả FPGA được cấu hình thành các khối logic và kết nối theo thiết kế.
2. Phân biệt mạch chuyên dụng chạy song song với chương trình tuần tự trên CPU.
3. Cân nhắc độ trễ, năng lượng và công sức phát triển khi chọn nền tảng.

## Kiến thức

CPU đọc và thực hiện tập lệnh tổng quát; FPGA gồm các khối logic và dây nối có thể được cấu hình để tạo mạch cho một nhiệm vụ. Nhiều tầng xử lý có thể hoạt động song song, hữu ích với luồng dữ liệu đều như lọc mẫu cảm biến. Nhưng thiết kế, kiểm tra và nạp cấu hình phức tạp hơn viết chương trình CPU; dữ liệu nhỏ hoặc thay đổi thường xuyên có thể không đáng chuyển sang FPGA. FPGA không tự động nhanh hơn cho mọi công việc.

## Ví dụ

Một bộ lọc ảnh có thể biến thành pipeline: mỗi chu kỳ nhận một điểm ảnh, xử lý nhiều phép toán theo mạch rồi đưa kết quả ra. Nếu chương trình chỉ lọc một ảnh nhỏ vài lần, CPU thông thường có thể đủ nhanh và đơn giản hơn.

## Luyện tập

1. Trong ví dụ pipeline, điều gì giúp FPGA xử lý liên tục nhiều điểm ảnh?
2. Nêu một trường hợp CPU có thể là lựa chọn hợp lý hơn.

### Đáp án gợi ý

1. Các tầng mạch chuyên dụng hoạt động song song trên luồng dữ liệu.
2. Tác vụ nhỏ, ít lần chạy hoặc thay đổi thuật toán thường xuyên.

Xem [cheatsheet của bài](/cheatsheet/fpga-logic-tai-cau-hinh-va-cpu/).

