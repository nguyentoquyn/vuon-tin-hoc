---
title: "Giới hạn quyền của nội dung nhúng bằng iframe sandbox"
summary: "Bắt đầu từ quyền bị hạn chế rồi chỉ bật token thật sự cần cho iframe."
grades: [9]
topic: "Cô lập nội dung nhúng trên trang web"
keywords: ["lớp 9","iframe","sandbox","quyền","HTML"]
---

## Sau bài này
- Nêu được sandbox hạn chế hành vi của tài liệu nhúng.
- Thêm riêng quyền cần thiết thay vì bật mọi khả năng.
- Nhận ra việc kết hợp một số quyền có thể làm yếu sự cô lập.

## Bật quyền tối thiểu cho khung nhúng

Thuộc tính sandbox giới hạn những gì tài liệu bên trong iframe có thể làm. Không có token cho phép, nhiều hành vi như chạy script hoặc gửi biểu mẫu bị chặn. Trang chủ có thể thêm từng token cho chức năng cần thiết; hãy thử nội dung để xác định quyền tối thiểu.

Không bật đồng thời allow-scripts và allow-same-origin cho nội dung không đáng tin từ cùng nguồn nếu không hiểu rủi ro: tài liệu có thể lấy lại nhiều khả năng mà sandbox định hạn chế. Sandbox không thay thế kiểm tra nguồn hay bảo vệ máy chủ.

~~~html
<iframe src="https://noi-dung.example"
        sandbox
        title="Bản đồ minh họa"></iframe>
~~~

Ví dụ chưa cấp quyền script hoặc biểu mẫu. Nếu sản phẩm cần một chức năng cụ thể, chỉ thêm token tương ứng sau khi đánh giá.

## Luyện tập
1. Một iframe chỉ cần hiển thị bản đồ tĩnh. Có cần bật mọi token quyền không?
2. Vì sao phải thận trọng khi cấp đồng thời allow-scripts và allow-same-origin?

### Đáp án gợi ý
1. Không; bắt đầu với sandbox hạn chế và chỉ bổ sung khi chức năng bắt buộc.
2. Kết hợp đó có thể làm nội dung cùng nguồn thoát khỏi phần lớn giới hạn dự kiến.

Xem [cheatsheet của bài](/cheatsheet/iframe-sandbox-gioi-han-noi-dung-nhung/).
