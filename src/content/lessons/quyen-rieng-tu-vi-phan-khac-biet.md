---
title: "Quyền riêng tư vi phân và dữ liệu thống kê"
summary: "Thêm nhiễu có kiểm soát vào thống kê để giảm khả năng suy ra câu trả lời của một cá nhân."
grades: [12]
topic: "Quyền riêng tư trong phân tích dữ liệu"
keywords: ["lớp 12", "differential privacy", "nhiễu", "dữ liệu thống kê"]
---

## Sau bài này

- Mô tả ý tưởng thêm nhiễu ngẫu nhiên vào kết quả tổng hợp.
- Hiểu đánh đổi giữa bảo vệ riêng tư và độ chính xác thống kê.
- Không nhầm dữ liệu đã làm nhiễu với dữ liệu được ẩn danh tuyệt đối.

## Bảo vệ câu trả lời của từng người

Một bảng thống kê có thể tiết lộ thông tin nếu nhóm quá nhỏ hoặc có nhiều truy vấn kết hợp. Quyền riêng tư vi phân (differential privacy) giới hạn mức một cá nhân có thể làm thay đổi kết quả, thường bằng cách thêm nhiễu đã được tính toán.

Với truy vấn đếm mà mỗi người đóng góp tối đa một đơn vị, hệ thống có thể thêm nhiễu quanh tổng. Kết quả có thể hơi cao hoặc thấp; tăng mức nhiễu thường giảm khả năng suy ra đóng góp riêng nhưng cũng làm số liệu kém chính xác hơn. Tham số `epsilon` thường dùng để diễn tả mức bảo vệ; epsilon nhỏ hơn thường bảo vệ mạnh hơn theo cùng cơ chế và giả định.

Đây không phải nút “xóa mọi thông tin cá nhân”. Cần giới hạn truy vấn, bảo vệ dữ liệu gốc và dùng thư viện/chuyên gia phù hợp nếu triển khai thật. Bài học chỉ dùng số liệu giả lập.

## Tự luyện

Nếu tăng độ nhiễu, điều gì có thể xảy ra với độ chính xác của tổng số được công bố?

### Đáp án gợi ý

Kết quả có thể lệch xa hơn khỏi tổng thật, nên độ chính xác giảm; đổi lại có thể giảm lượng thông tin về từng cá nhân.
