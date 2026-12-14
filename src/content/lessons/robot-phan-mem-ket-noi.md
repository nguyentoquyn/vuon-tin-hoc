---
title: "Dùng phần mềm lập trình để kết nối robot"
summary: "Phân biệt phần mềm điều khiển với kết nối vật lí và kiểm tra quy trình ghép robot với máy tính."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "phần mềm lập trình", "USB", "Wi-Fi", "Bluetooth"]
---

## Sau bài này

- Nêu được phần mềm làm gì trong quy trình điều khiển robot.
- Phân biệt kết nối qua USB, Wi-Fi và Bluetooth theo bộ thiết bị.
- Lập được trình tự kiểm tra từ nguồn đến trạng thái thiết bị được nhận.

## Phần mềm làm cầu nối

Phần mềm lập trình thường cung cấp nơi tạo/chỉnh sửa chương trình, gửi chương trình tới robot hoặc điều khiển robot qua một kết nối được hỗ trợ. Có bộ dùng khối lệnh, có bộ dùng văn bản, và có bộ hỗ trợ cả hai. Một cửa sổ chương trình đang mở chưa có nghĩa robot đã kết nối; dấu hiệu kết nối cũng chưa chứng minh chương trình điều khiển chạy đúng.

Quy trình phổ biến là: mở phần mềm được trường chọn → bật robot theo hướng dẫn → chọn phương thức/cổng kết nối → ghép hoặc nhận thiết bị → kiểm tra trạng thái → mới thử chương trình an toàn. Tên nút và thứ tự bật có thể khác theo phiên bản.

| Cách kết nối | Điều cần xác nhận | Lỗi thường gặp |
| --- | --- | --- |
| USB | Cáp hỗ trợ truyền dữ liệu, thiết bị/cổng được nhận | Cáp chỉ sạc, cổng khác, thiếu quyền |
| Bluetooth | Đúng robot, đã ghép theo hướng dẫn | Chọn nhầm thiết bị hoặc pin yếu |
| Wi-Fi | Đúng mạng/lớp và địa chỉ thiết bị theo kit | Máy và robot ở mạng khác nhau |

Chỉ dùng mạng hoặc phương thức do giáo viên hướng dẫn. Không ghép với thiết bị lạ, không đưa robot lên mạng công cộng, và không cài phần mềm hay driver trên máy trường nếu chưa được phép.

## Thực hành trên sơ đồ hoặc thiết bị lớp

Với một robot được giáo viên chỉ định, vẽ sơ đồ các bước kết nối trước khi làm. Ghi lại phương thức, tín hiệu cho biết phần mềm đã nhận robot và thông báo lỗi nếu có. Nếu chưa có thiết bị, phân tích ba phiếu tình huống: cáp sạc không truyền dữ liệu; máy tính ghép nhầm robot; robot mất nguồn giữa lúc kết nối.

Sau mỗi bước, chỉ thay đổi một yếu tố rồi kiểm tra lại. Không xóa cấu hình hoặc cài lại khi chưa ghi nhận trạng thái ban đầu.

### Tự kiểm tra

1. Phần mềm có vai trò gì ngoài việc hiển thị khối lệnh?
2. Vì sao “đã ghép Bluetooth” khác với “chương trình chạy đúng”?
3. Máy không nhận robot qua USB: nêu hai việc có thể kiểm tra an toàn.

### Đáp án gợi ý

Phần mềm giúp soạn, kiểm tra và truyền lệnh theo khả năng của thiết bị. Ghép nối chỉ xác nhận một kênh liên lạc; cấu hình chương trình và đầu ra vẫn phải kiểm tra riêng. Có thể xác nhận robot có nguồn và cáp truyền dữ liệu/đúng cổng theo hướng dẫn.
