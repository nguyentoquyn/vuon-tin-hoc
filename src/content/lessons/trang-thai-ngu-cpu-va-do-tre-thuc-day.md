---
title: "Trạng thái ngủ CPU tiết kiệm điện nhưng tăng độ trễ thức dậy"
summary: "Cân bằng mức tiêu thụ khi nhàn rỗi với thời gian cần để bộ xử lý sẵn sàng lại."
grades: [11]
topic: "Quản lý điện năng trong hệ thống máy tính"
keywords: ["lớp 11", "CPU", "trạng thái ngủ", "độ trễ", "tiết kiệm điện"]
---

## Mục tiêu

1. Phân biệt trạng thái hoạt động và trạng thái nghỉ sâu.
2. Giải thích nghỉ sâu giảm điện năng nhưng có thể cần thời gian thức dậy.
3. Chọn chế độ phù hợp giữa phản hồi nhanh và tiết kiệm năng lượng.

## Kiến thức

Khi không có việc, bộ xử lý có thể giảm xung hoặc vào trạng thái ngủ sâu hơn để giảm điện năng. Trạng thái sâu thường cần thêm thời gian để khôi phục đồng hồ, cache hoặc đường cấp điện. Một thiết bị phải phản hồi tức thời có thể ưu tiên trạng thái nông; thiết bị hoạt động bằng pin có thể chấp nhận thêm độ trễ để tiết kiệm năng lượng. Các con số và cách đặt tên trạng thái phụ thuộc bộ xử lý.

## Ví dụ

Trong mô hình minh họa, trạng thái nông dùng 2 W và thức dậy sau 5 µs; trạng thái sâu dùng 0,3 W nhưng cần 60 µs. Bộ điều khiển cảm biến cần phản ứng trong 20 µs có thể không chọn trạng thái sâu trước thời điểm đọc.

## Luyện tập

1. Trạng thái nào trong ví dụ dùng ít điện hơn?
2. Nếu giới hạn phản hồi là 20 µs, vì sao trạng thái sâu có thể không phù hợp?

### Đáp án gợi ý

1. Trạng thái sâu, 0,3 W.
2. Thời gian thức dậy 60 µs đã vượt giới hạn 20 µs.

Xem [cheatsheet của bài](/cheatsheet/trang-thai-ngu-cpu-va-do-tre-thuc-day/).

