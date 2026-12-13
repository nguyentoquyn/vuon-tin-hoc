---
title: "SNI giúp chọn tên máy chủ trên một địa chỉ IP"
summary: "Theo dõi cách tên miền trong bước bắt tay TLS giúp máy chủ chọn chứng chỉ phù hợp."
grades: [9]
topic: "Tên máy chủ trong quá trình bắt tay TLS"
keywords: ["lớp 9","TLS","SNI","chứng chỉ","HTTPS"]
---

## Sau bài này
- Nêu được SNI là tên máy chủ gửi trong lời chào TLS thông thường.
- Giải thích vì sao nhiều tên miền có thể dùng chung địa chỉ IP.
- Phân biệt lựa chọn chứng chỉ với việc xác thực tên máy chủ.

## Một IP có thể phục vụ nhiều tên

Khi nhiều trang dùng chung một địa chỉ IP, máy chủ cần biết tên máy khách muốn mở để chọn cấu hình và chứng chỉ phù hợp. Trong TLS thông thường, ClientHello có thể mang phần mở rộng SNI với tên máy chủ. Máy chủ dùng tên đó để chọn chứng chỉ trước khi nội dung HTTP được gửi.

SNI không thay thế việc trình duyệt kiểm tra chứng chỉ có hợp lệ cho đúng tên miền hay không. Một số cấu hình hiện đại có thể mã hóa tên trong ClientHello; ví dụ này xét kết nối không bật phần mở rộng mã hóa tên.

## Ví dụ

Hai tên lop.example và thu-vien.example cùng trỏ tới IP 203.0.113.8. SNI cho máy chủ biết cần chọn chứng chỉ nào trong lần kết nối; trình duyệt sau đó vẫn kiểm tra tên trong chứng chỉ.

## Luyện tập
1. SNI có phải địa chỉ IP của máy khách không?
2. Sau khi máy chủ gửi chứng chỉ, trình duyệt cần kiểm tra điều gì?

### Đáp án gợi ý
1. Không. SNI là tên máy chủ mà máy khách muốn kết nối.
2. Kiểm tra chứng chỉ và xác nhận tên miền yêu cầu được chứng chỉ bao phủ, cùng các điều kiện tin cậy khác.

Xem [cheatsheet của bài](/cheatsheet/tls-sni-chon-ten-may-chu-tren-ip-chung/).
