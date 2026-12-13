---
title: "Chỉ gửi yêu cầu tới máy chủ còn khỏe"
summary: "Kết hợp chính sách phân phối tải với health check để tránh máy lỗi tiếp tục nhận việc."
grades: [11]
topic: "Hệ thống dịch vụ: cân bằng tải"
keywords: ["lớp 11", "load balancing", "health check", "máy chủ", "dịch vụ"]
---

## Mục tiêu

1. Mô tả bộ cân bằng tải phân phối yêu cầu tới nhiều máy.
2. Phân biệt kiểm tra cổng mở với kiểm tra chức năng dịch vụ.
3. Giải thích vì sao cần tránh gửi tải quá nhanh vào máy vừa hồi phục.

## Kiến thức

Bộ cân bằng tải nhận yêu cầu và chọn một máy chủ theo chính sách như vòng tròn hoặc số kết nối đang hoạt động. Health check định kỳ xác định máy nào còn nhận được việc. Kiểm tra chỉ thấy tiến trình đang mở cổng chưa chắc chứng minh cơ sở dữ liệu hay phụ thuộc cần thiết cũng hoạt động. Khi máy thất bại, bộ cân bằng tạm loại nó; khi hồi phục, cần xác nhận ổn định trước khi tăng tải lại để tránh dao động lên xuống.

## Ví dụ

Có ba máy A, B, C. Health check của C thất bại liên tiếp theo ngưỡng đã đặt nên yêu cầu mới chỉ gửi tới A và B. Sau khi C trả lời kiểm tra chức năng thành công nhiều lần, nó được đưa lại dần vào nhóm phục vụ.

## Luyện tập

1. Nếu cổng HTTP mở nhưng dịch vụ không truy vấn được dữ liệu cần thiết, health check chỉ kiểm tra cổng có thể kết luận sai gì?
2. Vì sao không nên đưa máy vừa hồi phục trở lại toàn bộ tải ngay lập tức?

### Đáp án gợi ý

1. Có thể đánh dấu máy khỏe dù chức năng chính chưa dùng được.
2. Nó có thể chưa ổn định và lại thất bại khi nhận tải lớn.

Xem [cheatsheet của bài](/cheatsheet/can-bang-tai-bang-health-check/).

