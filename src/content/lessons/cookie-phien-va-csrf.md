---
title: "Cookie phiên đăng nhập và yêu cầu giả mạo CSRF"
summary: "Hiểu vì sao trình duyệt tự gửi cookie và cách máy chủ hạn chế yêu cầu trái phép."
grades: [12]
topic: "Bảo mật ứng dụng web"
keywords: ["lớp 12", "cookie", "phiên", "CSRF", "web"]
---

## Sau bài này

- Mô tả cookie phiên giúp máy chủ nhận biết các yêu cầu cùng phiên.
- Giải thích rủi ro khi trình duyệt tự gửi cookie.
- Nêu các lớp bảo vệ CSRF ở phía ứng dụng web.

## Trình duyệt giữ mã phiên

Sau khi đăng nhập, máy chủ có thể cấp cookie chứa mã phiên khó đoán. Trình duyệt gửi cookie theo quy tắc domain/path và thuộc tính. Nếu người dùng đang đăng nhập, một trang khác có thể cố khiến trình duyệt gửi yêu cầu thay đổi dữ liệu; đây là một dạng CSRF.

Máy chủ thường kiểm tra token CSRF gắn với phiên; cookie `SameSite` giúp hạn chế một số yêu cầu liên trang. `Secure` chỉ gửi cookie qua HTTPS; `HttpOnly` ngăn JavaScript phía trang đọc cookie. Các thuộc tính này hỗ trợ bảo vệ nhưng không thay thế kiểm tra quyền, xác nhận thao tác nhạy cảm và thiết kế yêu cầu an toàn.

Không chép token hoặc cookie thật vào bài tập hay ảnh chụp màn hình. Chỉ thử nghiệm trong môi trường học tập được phép.

## Tự luyện

Vì sao `HttpOnly` không tự ngăn được CSRF?

### Đáp án gợi ý

`HttpOnly` cản JavaScript đọc cookie; trình duyệt vẫn tự gửi cookie theo quy tắc. CSRF cần biện pháp riêng như kiểm tra token và thuộc tính `SameSite`.
