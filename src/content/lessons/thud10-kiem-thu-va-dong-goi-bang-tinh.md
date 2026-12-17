---
title: "Kiểm thử và đóng gói sản phẩm bảng tính"
summary: "Thử đầu vào bình thường, biên và thiếu; ghi lỗi, sửa có kiểm soát rồi bàn giao tệp dễ kiểm tra."
grades: [10]
topic: "Chuyên đề Tin học ứng dụng · Bảng tính"
keywords: ["lớp 10", "Chuyên đề ICT", "kiểm thử", "bảng tính", "đóng gói"]
---

## Sau bài này

- Viết ca kiểm thử dựa trên yêu cầu, không chỉ nhìn xem bảng có đẹp không.
- Thử dữ liệu hợp lệ, biên và không tồn tại để phát hiện lỗi.
- Bàn giao tệp nguồn, bản xuất và ghi chú sử dụng mà không lộ dữ liệu riêng.

## Một bảng tính là một chương trình nhỏ

Ô nhập, công thức, bảng tra và báo cáo phụ thuộc nhau. Một sai địa chỉ có thể cho ra con số trông hợp lý nhưng sai. Tạo bản sao trước khi thử. Ghi bảng `Ca thử | Đầu vào | Kết quả mong đợi | Kết quả thực tế | Đạt?`.

Thử ít nhất: một trường hợp thông thường; đầu vào đúng ngưỡng; lựa chọn không đánh dấu; mã không có trong bảng tra; một trường để trống. Khi phát hiện sai, ghi lại ca thử, sửa một nguyên nhân, chạy lại ca đó và những ca đã từng đạt.

## Đóng gói an toàn

1. Xóa dữ liệu thật không cần bàn giao; dùng dữ liệu giả lập để minh họa.
2. Ghi rõ ô nào được nhập và ô nào có công thức.
3. Giữ tệp có thể sửa và tạo bản PDF/ảnh chụp nếu cần xem nhanh.
4. Đặt tên có số phiên bản; ghi phần mềm/phiên bản nếu có yếu tố tương thích.
5. Nhờ bạn khác mở tệp trên thiết bị khác và thử một ca.

Bảo vệ trang tính hoặc ẩn trang chỉ giúp tránh sửa nhầm; không phải cách giữ bí mật dữ liệu. Chỉ chia sẻ tệp với người được phép.

**Tiêu chí hoàn thành:** công thức không báo lỗi ở ca hợp lệ; lỗi đầu vào được nhận ra; tổng kiểm tra bằng phép tính độc lập; người nhận biết cách mở và nhập dữ liệu.

## Tự luyện

Đơn hàng từ 100.000 đồng được miễn phí giao hàng. Bạn đã thử đơn 90.000 đồng và 110.000 đồng, cả hai đều cho kết quả đúng. Cần thử thêm đơn nào để phát hiện công thức dùng nhầm dấu lớn hơn thay cho lớn hơn hoặc bằng?

### Đáp án gợi ý

Thử đơn đúng 100.000 đồng. Đơn này phải được miễn phí. Nếu công thức chỉ xét giá trị lớn hơn 100.000 đồng thì khách vẫn bị tính phí ở đúng ngưỡng.
