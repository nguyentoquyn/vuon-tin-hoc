---
title: "Content Security Policy như lớp phòng vệ trình duyệt"
summary: "Giới hạn nguồn tài nguyên mà trang được phép tải để giảm tác động của một số lỗi chèn nội dung."
grades: [12]
topic: "Chính sách an toàn nội dung web"
keywords: ["lớp 12", "CSP", "Content Security Policy", "XSS"]
---

## Sau bài này

- Mô tả CSP là chính sách máy chủ gửi cho trình duyệt.
- Đọc chỉ thị giới hạn nguồn script và tài nguyên.
- Nêu vì sao CSP bổ sung chứ không thay thế sửa lỗi XSS.

## Trình duyệt chỉ tải từ nguồn được cho phép

Máy chủ có thể gửi header `Content-Security-Policy` để nêu nguồn script, ảnh hoặc kết nối mà trang được phép dùng. Ví dụ minh họa:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'
```

`default-src 'self'` làm nguồn mặc định cho các chỉ thị tải tài nguyên chưa được khai báo; `script-src 'self'` giới hạn script; `object-src 'none'` chặn plugin nhúng kiểu cũ. Chính sách cụ thể phải khớp trang. Nếu trang cần script của một miền bên ngoài mà chính sách không cho, chức năng sẽ bị chặn; vì vậy nên triển khai quan sát/chế độ report trước khi siết chặt. Tránh cho phép rộng bằng wildcard hoặc `unsafe-inline` nếu có lựa chọn an toàn hơn.

CSP là lớp phòng vệ bổ sung, không làm dữ liệu đầu vào tự nhiên an toàn và không thay thế mã hóa đầu ra, kiểm soát truy cập hay vá XSS. Header sai cũng có thể chặn chính nội dung hợp lệ. Kiểm tra trên môi trường thử nghiệm và theo dõi báo cáo trước khi áp dụng rộng.

## Tự luyện

Nếu CSP chặn script hợp lệ của trang, điều đó có chứng minh chính sách không có ích không?

### Đáp án gợi ý

Không. Có thể cấu hình chưa khớp chức năng; cần xem báo cáo và điều chỉnh danh sách nguồn tối thiểu, không mở quyền rộng tùy tiện.
