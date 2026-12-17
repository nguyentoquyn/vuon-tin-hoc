---
title: "Khi nào các bản sao dữ liệu đồng nhất? (Eventual Consistency)"
summary: "Theo dõi vì sao hai máy có thể tạm thời thấy phiên bản khác nhau rồi hội tụ."
grades: [12]
topic: "Mô hình nhất quán trong hệ phân tán"
keywords: ["lớp 12", "nhất quán cuối cùng", "bản sao dữ liệu", "hệ phân tán", "đồng bộ"]
---

## Mục tiêu

1. Phân biệt trạng thái tạm lệch với trạng thái hội tụ sau khi ngừng ghi.
2. Nêu điều kiện cần để các bản sao cuối cùng nhận cùng cập nhật.
3. Nhận biết mô hình này không bảo đảm đọc ngay sau ghi luôn thấy dữ liệu mới.

## Kiến thức

Hệ phân tán thường lưu bản sao ở nhiều máy để giảm độ trễ hoặc tăng khả năng hoạt động. Khi một cập nhật cần thời gian truyền, máy A có thể đã thấy giá trị mới còn máy B vẫn giữ giá trị cũ. Nhất quán cuối cùng nói rằng nếu không có cập nhật mới và việc truyền thông điệp tiếp tục thành công theo giả định của hệ thống, các bản sao cuối cùng sẽ hội tụ. Nó không tự bảo đảm mọi lần đọc đều thấy ghi mới ngay lập tức.

## Ví dụ

Bản ghi lớp học đổi phòng từ A sang B tại máy chủ chính. Một thiết bị ngoại tuyến vẫn hiển thị phòng A trong vài phút; khi nối lại và nhận bản cập nhật, nó chuyển sang B. Nếu người dùng cần xác nhận ngay, hệ thống phải chọn quy tắc đọc/ghi mạnh hơn hoặc báo rõ dữ liệu có thể cũ.

## Luyện tập

1. Hai bản sao hiện khác nhau trong lúc cập nhật đang truyền. Điều đó có trái với nhất quán cuối cùng không?
2. Điều gì có thể xảy ra nếu một bản sao không bao giờ nhận thông điệp cập nhật?

### Đáp án gợi ý

1. Không nhất thiết; chúng có thể lệch tạm thời rồi hội tụ.
2. Không thể bảo đảm hội tụ; cần giả định truyền lại hoặc xử lý lỗi để cập nhật tới nơi.

Xem [cheatsheet của bài](/cheatsheet/nhat-quan-cuoi-trong-he-phan-tan/).

