---
title: "Tường lửa và cổng mạng kiểm soát kết nối"
summary: "Hiểu tường lửa lọc kết nối theo quy tắc và cổng giúp chuyển dữ liệu tới ứng dụng."
grades: [10]
topic: "Tường lửa và kiểm soát truy cập mạng"
keywords: ["lớp 10", "tường lửa", "cổng mạng", "port", "an toàn mạng"]
---

## Sau bài này

- Nêu vai trò cơ bản của tường lửa.
- Phân biệt địa chỉ máy với cổng ứng dụng ở mức khái niệm.
- Hiểu vì sao không nên mở cổng tùy tiện trên mạng gia đình hoặc trường học.

## Một máy có thể chạy nhiều dịch vụ

Địa chỉ IP giúp định tuyến dữ liệu tới thiết bị trong mạng. **Cổng** là số giúp hệ điều hành chuyển dữ liệu đến dịch vụ phù hợp trên thiết bị đó. Một quy tắc có thể nói rằng ứng dụng nào được phép nhận kết nối, trên giao thức và cổng nào.

**Tường lửa** áp dụng quy tắc để cho phép hoặc chặn kết nối. Tường lửa có thể chạy trên thiết bị hoặc ở thiết bị mạng. Mở một cổng cho phép luồng kết nối tới dịch vụ nghe ở cổng ấy; nếu dịch vụ yếu hoặc cấu hình sai, rủi ro tăng lên. Người dùng nên giữ cấu hình mặc định an toàn và nhờ quản trị viên xử lý khi cần.

## Ví dụ

Máy chủ của thư viện cung cấp trang web qua dịch vụ HTTP/HTTPS. Tường lửa của máy chủ chỉ cho lưu lượng cần thiết tới dịch vụ web; trang đó không cần cho mọi cổng quản trị có thể truy cập từ Internet.

## Thực hành: yêu cầu mở cổng

Một trò chơi lạ đề nghị em tắt toàn bộ tường lửa để “chạy mượt hơn”. Em sẽ làm gì? Nêu một cách an toàn để tìm hỗ trợ.

### Đáp án gợi ý

Không tắt toàn bộ tường lửa. Hỏi giáo viên hoặc người quản trị xem trò chơi có được phép và cần cấu hình gì; chỉ người có thẩm quyền mới thay đổi quy tắc cần thiết.
