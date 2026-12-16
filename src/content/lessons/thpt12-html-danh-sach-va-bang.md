---
title: Tạo danh sách và bảng dữ liệu HTML
summary: Biểu diễn mục cùng cấp bằng danh sách và dữ liệu dạng hàng/cột bằng bảng có tiêu đề.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - HTML
  - danh sách
  - bảng
  - caption
---

## Sau bài này

- Chọn danh sách có thứ tự hoặc không thứ tự theo ý nghĩa.
- Tạo bảng có hàng tiêu đề và chú thích khi cần.
- Tránh dùng bảng để dàn trang.

## Ý tưởng cốt lõi

Danh sách `ul` phù hợp nhóm mục không cần thứ tự; `ol` phù hợp các bước hoặc thứ tự có ý nghĩa; từng mục nằm trong `li`. Bảng `table` dành cho dữ liệu hai chiều, dùng `th` cho ô tiêu đề, `td` cho dữ liệu và có thể thêm `caption`. Trên màn hình hẹp, bảng rộng cần cách trình bày dễ cuộn/đọc.

## Ví dụ có hướng giải

Ba bước đăng ký theo thứ tự dùng `ol`; danh sách đồ dùng không có thứ tự dùng `ul`. Lịch có cột ngày, hoạt động, địa điểm là dữ liệu bảng với một hàng tiêu đề và các hàng sự kiện.

Trước khi viết thẻ, hỏi mỗi mục có thứ tự không. Với bảng, viết nhãn cột trước, rồi tạo từng hàng có cùng số ô; đặt phần đầu bảng vào `thead`, dữ liệu vào `tbody` nếu dùng; kiểm tra tiêu đề mô tả đúng giá trị bên dưới.

## Thử áp dụng

Một trang có các môn tự chọn không theo thứ tự và lịch ba ngày theo cột. Chọn kiểu danh sách cho môn và cấu trúc cho lịch.

### Gợi ý đáp án

Dùng `ul` cho môn. Lịch dùng `table` với `caption`, hàng tiêu đề ngày/hoạt động và các ô dữ liệu tương ứng; trên thiết bị nhỏ cần kiểm tra khả năng đọc.

## Tự rà soát

- Bảng vẫn có ý nghĩa khi đọc theo tiêu đề cột, không chỉ dựa vào màu.
- Bảng dữ liệu lớn cần tránh đưa dữ liệu cá nhân không cần thiết lên trang công khai.
