---
title: "Referrer Policy giới hạn URL gửi kèm yêu cầu"
summary: "Chọn mức thông tin trang trước được gửi khi người dùng mở liên kết."
grades: [9]
topic: "Giảm rò rỉ đường dẫn qua tiêu đề Referer"
keywords: ["lớp 9","Referrer-Policy","Referer","riêng tư","web"]
---

## Sau bài này
- Phân biệt gửi toàn URL với chỉ gửi nguồn gốc trang.
- Chọn chính sách hạn chế thông tin khi đi sang website khác.
- Nhận ra chính sách không ẩn địa chỉ IP hay mọi dữ liệu duyệt web.

## Trang trước có thể để lại dấu vết

Trình duyệt có thể gửi tiêu đề Referer cho yêu cầu tiếp theo để trang đích biết người dùng đến từ đâu. Tùy chính sách, dữ liệu gửi có thể chứa nguồn gốc, đường dẫn hoặc không có. Đường dẫn đôi khi chứa mã lớp học hoặc bộ lọc riêng tư, nên trang cần cân nhắc chính sách phù hợp.

strict-origin-when-cross-origin thường gửi toàn nguồn gốc trong cùng nguồn và chỉ nguồn gốc khi sang nguồn khác qua HTTPS; một yêu cầu kém an toàn có thể không nhận referrer. Chính sách này không che địa chỉ IP và không thay thế thiết kế URL tránh chứa bí mật.

~~~html
<a href="https://ngoai.example" rel="noreferrer">Mở trang ngoài</a>
~~~

Liên kết có thể yêu cầu không gửi referrer. Trang cũng có thể đặt chính sách ở mức tài liệu hoặc tiêu đề phản hồi.

## Luyện tập
1. Vì sao không nên đặt mã truy cập cá nhân trong đường dẫn trang?
2. Khi sang website khác, strict-origin-when-cross-origin gửi phần nào trong trường hợp thông thường qua HTTPS?

### Đáp án gợi ý
1. Đường dẫn có thể xuất hiện trong lịch sử, log hoặc referrer tùy chính sách.
2. Chỉ gửi origin, không gửi toàn bộ đường dẫn và query.

Xem [cheatsheet của bài](/cheatsheet/referrer-policy-gioi-han-url-gui-kem/).
