---
title: "Bộ nhớ đệm HTTP với ETag và phản hồi 304"
summary: "Kiểm tra tài nguyên có đổi không trước khi tải lại toàn bộ nội dung."
grades: [12]
topic: "Tối ưu truyền tải nội dung web"
keywords: ["lớp 12", "HTTP", "ETag", "cache", "304"]
---

## Sau bài này

- Mô tả ETag như mã xác thực phiên bản biểu diễn của tài nguyên.
- Theo dõi trao đổi `If-None-Match` và `304 Not Modified`.
- Nhận ra bộ nhớ đệm cần chính sách phù hợp với dữ liệu.

## Hỏi xem phiên bản có đổi không

Máy chủ có thể trả `ETag` cùng nội dung, ví dụ một mã phiên bản của trang sách. Lần sau, trình duyệt gửi lại mã đó trong `If-None-Match`. Nếu nội dung chưa đổi, máy chủ có thể trả `304 Not Modified` để trình duyệt dùng bản đã lưu.

```http
HTTP/1.1 200 OK
ETag: "sach-v7"
Cache-Control: max-age=60
```

```http
GET /sach/7
If-None-Match: "sach-v7"
```

```http
HTTP/1.1 304 Not Modified
```

ETag giúp kiểm tra phiên bản; nó không mã hóa dữ liệu và không tự quyết định ai được xem. Dữ liệu cá nhân hoặc thay đổi theo người dùng cần chính sách cache thận trọng. `Cache-Control` hướng dẫn thời gian và phạm vi lưu. Chỉ dùng bản cache khi máy chủ cho phép và dữ liệu còn phù hợp.

## Tự luyện

Trình duyệt gửi `If-None-Match: "v7"`, máy chủ trả 304. Trình duyệt thường làm gì?

### Đáp án gợi ý

Dùng bản nội dung đã lưu có ETag tương ứng, thay vì tải lại toàn bộ phần thân.
