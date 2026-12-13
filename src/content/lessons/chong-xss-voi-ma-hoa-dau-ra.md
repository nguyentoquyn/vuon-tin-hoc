---
title: "Ngăn XSS bằng cách hiển thị dữ liệu an toàn"
summary: "Không để văn bản người dùng được hiểu như mã lệnh chạy trong trang web."
grades: [12]
topic: "Bảo mật ứng dụng web"
keywords: ["lớp 12", "XSS", "mã hóa đầu ra", "web"]
---

## Sau bài này

- Giải thích Cross-Site Scripting là gì ở mức khái niệm.
- Phân biệt văn bản hiển thị với mã HTML/JavaScript được trình duyệt diễn giải.
- Nêu cách dùng cơ chế escape tự động và kiểm tra đầu vào theo ngữ cảnh.

## Giữ dữ liệu là dữ liệu

Nếu ứng dụng chèn trực tiếp nội dung người dùng vào HTML, trình duyệt có thể diễn giải một số ký tự như mã thay vì văn bản. Lỗ hổng XSS có thể khiến mã chạy trong trang của ứng dụng đối với người xem.

Dùng template engine tự escape nội dung theo mặc định; tránh ghép chuỗi HTML thủ công. Nếu cần cho phép định dạng, dùng thư viện lọc HTML đáng tin cậy với cấu hình phù hợp. Kiểm tra đầu vào hữu ích nhưng không thay thế mã hóa đầu ra theo ngữ cảnh; chính sách CSP là lớp hỗ trợ thêm.

```python
# Trong template engine có auto-escaping, in biến bằng cú pháp an toàn.
# Không ghép chuỗi như: html = "<p>" + ten_nguoi_dung + "</p>"
```

Đây là bài học phòng vệ. Không thử payload trên trang thật; chỉ dùng ứng dụng demo được phép. XSS khác SQL injection: truy vấn SQL vẫn cần tham số hóa riêng.

## Tự luyện

Vì sao chỉ từ chối ký tự `<` ở đầu vào chưa phải là giải pháp tổng quát?

### Đáp án gợi ý

Mỗi ngữ cảnh hiển thị có quy tắc khác nhau, và lọc đầu vào có thể bỏ sót cách mã hóa khác. Cần dùng cơ chế escape an toàn ở đầu ra theo ngữ cảnh và tránh chèn mã trực tiếp.
