---
title: "HTTP: trình duyệt gửi yêu cầu, máy chủ trả lời"
summary: "Theo dõi yêu cầu và phản hồi HTTP để hiểu cách trình duyệt nhận trang web."
grades: [12]
topic: "Tạo trang web và giao tiếp trên mạng"
keywords: ["lớp 12", "HTTP", "trình duyệt", "máy chủ", "GET", "POST", "mã trạng thái"]
---

## Sau bài này

- Mô tả vai trò của trình duyệt và máy chủ web.
- Nhận biết phần chính của một yêu cầu và phản hồi HTTP.
- Phân biệt mã trạng thái thành công, không tìm thấy và lỗi máy chủ.

## Một trang được tải qua các bước

Khi mở địa chỉ trang, trình duyệt (máy khách) gửi **yêu cầu** tới máy chủ. Máy chủ xử lý và trả **phản hồi**, có thể gồm mã trạng thái, tiêu đề và nội dung HTML. Trình duyệt đọc HTML/CSS rồi hiển thị trang.

Ví dụ rút gọn:

```text
Yêu cầu:
GET /bai-hoc/tim-kiem/ HTTP/1.1
Host: vuontin.example

Phản hồi:
HTTP/1.1 200 OK
Content-Type: text/html

<!doctype html> ...
```

`GET` thường yêu cầu đọc tài nguyên. `POST` thường gửi dữ liệu để máy chủ xử lý; bản thân tên phương thức không bảo đảm dữ liệu an toàn. Dùng HTTPS để mã hóa kết nối bằng TLS và vẫn phải bảo vệ dữ liệu ở ứng dụng.

## Mã trạng thái cho biết kết quả

- `200` — yêu cầu thành công.
- `404` — không tìm thấy tài nguyên ở địa chỉ đó.
- `500` — lỗi phía máy chủ khi xử lý.

Đây là một vài mã phổ biến; còn nhiều mã khác. Nếu đường dẫn sai, máy chủ có thể trả 404 dù kết nối Internet vẫn hoạt động.

## Thực hành và tự kiểm tra

Vẽ mũi tên trình duyệt → máy chủ cho yêu cầu và máy chủ → trình duyệt cho phản hồi. Dự đoán mã phù hợp khi trang tồn tại, khi URL gõ sai và khi chương trình máy chủ gặp lỗi nội bộ.

1. Ai gửi yêu cầu HTTP?
2. `404` nói gì?
3. HTTP có tự mã hóa nội dung không?

### Đáp án gợi ý

1. Trình duyệt hoặc một máy khách khác.
2. Không tìm thấy tài nguyên được yêu cầu.
3. Không; HTTPS bổ sung mã hóa TLS cho kết nối.
