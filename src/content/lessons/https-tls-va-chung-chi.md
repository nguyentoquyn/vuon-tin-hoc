---
title: "TLS bảo vệ kết nối HTTPS như thế nào?"
summary: "Tìm hiểu cách TLS bảo vệ đường truyền và điều chứng chỉ số có thể xác nhận."
grades: [12]
topic: "Mạng máy tính và an toàn truyền thông"
keywords: ["lớp 12", "HTTPS", "TLS", "chứng chỉ số", "mạng"]
---

## Sau bài này

- Giải thích HTTPS dùng TLS để bảo vệ kết nối giữa trình duyệt và máy chủ.
- Nêu vai trò xác thực tên miền của chứng chỉ.
- Hiểu biểu tượng kết nối an toàn không chứng minh nội dung trang là đáng tin.

## Bảo vệ đường truyền

TLS thiết lập kênh được mã hóa để người đứng giữa mạng khó đọc hoặc sửa dữ liệu đang truyền. Trong quá trình bắt tay, trình duyệt kiểm tra chứng chỉ và tên miền; chứng chỉ được cấp bởi tổ chức mà hệ thống tin cậy.

HTTPS không bảo đảm trang web trung thực, không bị lừa đảo hoặc xử lý dữ liệu đúng mục đích. Trang lừa đảo cũng có thể dùng HTTPS. Hãy kiểm tra tên miền, nguồn liên kết và yêu cầu dữ liệu; không gửi mật khẩu hoặc thông tin riêng chỉ vì thấy biểu tượng khóa.

```text
Trình duyệt ── bắt tay TLS, kiểm tra chứng chỉ ── Máy chủ
     ╰──────── dữ liệu HTTP được bảo vệ ─────────╯
```

Chứng chỉ giúp xác nhận kết nối với miền được nêu và hỗ trợ thiết lập khóa phiên; nó không thay thế đánh giá nội dung hay quyền riêng tư của dịch vụ.

## Tự luyện

Một trang có HTTPS yêu cầu nhập mật khẩu tài khoản trường qua đường link lạ. Biểu tượng HTTPS có đủ để xác nhận yêu cầu an toàn không?

### Đáp án gợi ý

Không. Cần kiểm tra tên miền và xác nhận đường dẫn qua kênh chính thức; HTTPS chỉ bảo vệ kết nối tới miền đó.
