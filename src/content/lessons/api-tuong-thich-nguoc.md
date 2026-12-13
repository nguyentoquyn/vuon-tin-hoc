---
title: "Thay đổi API mà không làm hỏng ứng dụng cũ"
summary: "Phân biệt thay đổi bổ sung an toàn với thay đổi phá vỡ hợp đồng và lập kế hoạch chuyển đổi cho khách dùng API."
grades: [10]
topic: "Tương thích ngược của API"
keywords: ["lớp 10","API","tương thích ngược","hợp đồng","breaking change","JSON"]
---

## Mục tiêu

- Nhận ra thay đổi API có thể làm mã khách cũ hỏng.
- Ưu tiên thay đổi bổ sung mà vẫn giữ hợp đồng hiện có.
- Lập kế hoạch thông báo và chuyển đổi khi cần thay đổi phá vỡ.

## Giải thích

API là hợp đồng giữa máy chủ và các chương trình khách. Chương trình khách có thể dựa vào tên trường, kiểu dữ liệu, mã trạng thái và quy tắc xử lý. Một thay đổi **tương thích ngược** cho phép khách cũ tiếp tục hoạt động theo hợp đồng trước.

Thêm trường phản hồi tùy chọn thường ít rủi ro hơn đổi tên hoặc xóa trường, nếu khách cũ bỏ qua trường chưa biết và hợp đồng cho phép bổ sung. Đổi một số thành chuỗi, đổi ý nghĩa của trường hoặc bắt buộc tham số mới có thể làm khách cũ lỗi. Khi phải phá vỡ hợp đồng, cần thông báo, giữ phiên bản cũ trong khoảng chuyển tiếp nếu có thể, cung cấp hướng dẫn nâng cấp và kiểm tra các khách quan trọng. Không giả định mọi khách đều cập nhật cùng ngày.

## Ví dụ

Phản hồi cũ:

~~~json
{"ma":"P12","ten":"Phòng đọc"}
~~~

Thêm trường tùy chọn có thể giữ các khách cũ hoạt động:

~~~json
{"ma":"P12","ten":"Phòng đọc","tang":2}
~~~

Nếu đổi ten thành nhan, khách đang đọc trường ten có thể không còn hiển thị tên. Thay đổi đó cần thời gian chuyển tiếp hoặc phiên bản hợp đồng mới.

## Luyện tập

1. Thêm một trường tùy chọn vào phản hồi có luôn phá khách cũ không?
2. Vì sao đổi kiểu của trường ma có thể làm khách cũ lỗi?
3. Nêu hai việc cần làm trước khi bỏ một trường đã công bố.

## Đáp án gợi ý

1. Thường không, nếu khách bỏ qua trường chưa biết và hợp đồng cho phép bổ sung.
2. Khách có thể so sánh, định dạng hoặc tra cứu mã theo kiểu cũ.
3. Thông báo thời gian ngừng hỗ trợ, hướng dẫn trường thay thế và kiểm tra/trao đổi với khách còn sử dụng.

