---
title: "SMTP, IMAP và POP3 làm những việc khác nhau"
summary: "Theo dõi email từ lúc gửi tới máy chủ và phân biệt giao thức gửi với giao thức đọc hộp thư."
grades: [9]
topic: "Giao thức thư điện tử"
keywords: ["lớp 9","SMTP","IMAP","POP3","email","máy chủ thư"]
---

## Mục tiêu

- Nêu vai trò chính của SMTP trong việc gửi và chuyển tiếp thư.
- Phân biệt cách đọc hộp thư qua IMAP và POP3.
- Vẽ đường đi đơn giản của một thư điện tử.

## Giải thích

Thư điện tử đi qua máy chủ thay vì được gửi thẳng từ màn hình người gửi tới màn hình người nhận. **SMTP** thường dùng khi ứng dụng gửi thư lên máy chủ của mình và khi các máy chủ thư chuyển thư cho nhau. Người nhận mở hộp thư bằng giao thức truy cập thư: **IMAP** giữ trạng thái thư đồng bộ trên máy chủ giữa nhiều thiết bị; **POP3** thường tải thư về thiết bị theo cấu hình sử dụng.

Tên giao thức không bảo đảm thư đã tới hộp thư đến. Máy chủ có thể từ chối, trì hoãn hoặc chuyển thư vào thư rác. Kết nối hiện đại thường cần được bảo vệ bằng mã hóa và xác thực; không gửi mật khẩu qua kết nối không an toàn.

## Ví dụ

~~~text
Ứng dụng người gửi
   └─ SMTP → máy chủ gửi
                └─ SMTP → máy chủ nhận
                              ├─ IMAP ← điện thoại đọc thư
                              └─ IMAP ← máy tính đọc cùng hộp thư
~~~

Nếu đánh dấu thư đã đọc trên một thiết bị dùng IMAP, trạng thái đó thường đồng bộ sang thiết bị khác. Cách hoạt động cụ thể còn tùy máy chủ và cấu hình.

## Luyện tập

1. Giao thức nào thường dùng để gửi thư lên máy chủ?
2. Giao thức nào thường giữ hộp thư đồng bộ nhiều thiết bị?
3. SMTP thành công ở bước gửi ban đầu có bảo đảm thư vào hộp thư đến không?

## Đáp án gợi ý

1. SMTP.
2. IMAP.
3. Không. Thư còn qua các máy chủ và bộ lọc; có thể bị trì hoãn hoặc đưa vào thư rác.

