---
title: "WebSocket cho trao đổi hai chiều theo thời gian thực"
summary: "Giữ một kênh kết nối để trình duyệt và máy chủ gửi sự kiện qua lại."
grades: [12]
topic: "Giao tiếp web thời gian thực"
keywords: ["lớp 12", "WebSocket", "HTTP", "kết nối hai chiều"]
---

## Sau bài này

- Phân biệt WebSocket với việc liên tục hỏi máy chủ bằng polling.
- Mô tả kết nối có thể gửi dữ liệu từ cả hai phía.
- Nêu một số điều cần giới hạn và xác thực trong ứng dụng thật.

## Kênh mở để gửi sự kiện

Trong polling, trình duyệt lặp lại yêu cầu “có gì mới chưa?”. WebSocket bắt đầu bằng một thủ tục bắt tay qua HTTP rồi chuyển sang kênh kết nối hai chiều. Sau khi mở, cả trình duyệt lẫn máy chủ có thể gửi thông điệp mà không cần tạo yêu cầu HTTP mới cho từng sự kiện.

```text
Trình duyệt ── bắt tay ──> Máy chủ
Trình duyệt <════════════> Máy chủ
              sự kiện hai chiều
```

Ví dụ là bảng điểm trực tiếp trong trò chơi lớp học hoặc trạng thái cộng tác. Kết nối có thể bị ngắt khi mạng đổi; ứng dụng cần xử lý nối lại và trạng thái cũ. Máy chủ vẫn phải xác thực người dùng, kiểm tra quyền với từng kênh, giới hạn kích thước/tần suất thông điệp và kiểm tra nguồn kết nối. WebSocket không tự mã hóa nếu không dùng kênh TLS tương ứng và không tự bảo vệ dữ liệu khỏi người nhận không có quyền.

## Tự luyện

Vì sao WebSocket phù hợp hơn polling liên tục cho bảng điểm cập nhật thường xuyên?

### Đáp án gợi ý

Máy chủ có thể đẩy sự kiện ngay trên kết nối đang mở, giảm yêu cầu lặp; vẫn cần quản lý ngắt kết nối và quyền truy cập.
