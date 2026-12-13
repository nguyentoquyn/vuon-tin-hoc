---
title: "Luồng OAuth Authorization Code với PKCE"
summary: "Hiểu cách ứng dụng nhận quyền truy cập qua mã dùng một lần mà không thu mật khẩu người dùng."
grades: [12]
topic: "Ủy quyền an toàn cho ứng dụng web"
keywords: ["lớp 12", "OAuth", "PKCE", "Authorization Code", "ủy quyền"]
---

## Sau bài này

- Mô tả các vai trò người dùng, ứng dụng khách và máy chủ ủy quyền.
- Nêu vai trò của code verifier và challenge trong PKCE.
- Phân biệt OAuth ủy quyền với đăng nhập định danh OpenID Connect.

## Không chia sẻ mật khẩu với ứng dụng thứ ba

Ứng dụng có thể chuyển người dùng tới nhà cung cấp tài khoản để xin quyền giới hạn, chẳng hạn đọc lịch. Người dùng đăng nhập ở trang của nhà cung cấp; ứng dụng nhận một authorization code rồi đổi lấy token theo hợp đồng. PKCE tạo `code_verifier` bí mật tạm thời và gửi bản biến đổi `code_challenge` ở bước đầu. Khi đổi mã, ứng dụng gửi verifier; kẻ chỉ nhìn thấy authorization code khó dùng nó thay ứng dụng.

```text
Ứng dụng tạo verifier → gửi challenge khi chuyển người dùng
Nhà cung cấp xác nhận quyền → trả authorization code
Ứng dụng gửi code + verifier → nhận token theo quyền được cấp
```

Ứng dụng nên dùng thư viện chuẩn, `state` để gắn phản hồi với phiên yêu cầu, redirect URI được đăng ký chính xác và scope tối thiểu. Không tự xây luồng mật mã hoặc yêu cầu người dùng gửi mật khẩu cho ứng dụng thứ ba. OAuth chủ yếu mô tả ủy quyền; nếu cần đăng nhập định danh, OpenID Connect bổ sung lớp thông tin xác thực.

## Tự luyện

Kẻ xấu nhìn thấy authorization code nhưng không biết verifier. PKCE giúp bảo vệ bước đổi mã thế nào?

### Đáp án gợi ý

Máy chủ yêu cầu verifier khớp challenge đã gửi trước đó, nên chỉ có code thường chưa đủ để đổi token.
