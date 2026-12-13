---
title: "Đọc URL và vai trò của DNS"
summary: "Tách các phần của URL và theo dõi cách tên miền được chuyển thành địa chỉ máy chủ."
grades: [12]
topic: "Tạo trang web và giao tiếp trên mạng"
keywords: ["lớp 12", "URL", "DNS", "HTTP", "mạng", "Python"]
---

## Sau bài này

- Nhận biết scheme, hostname, cổng, đường dẫn, query và fragment trong URL.
- Giải thích DNS phân giải hostname thành địa chỉ IP.
- Nêu được fragment thường do trình duyệt xử lý, không gửi như phần đường dẫn HTTP.

## Các phần của một địa chỉ

```text
https://tin.example:443/khoa-hoc?lop=12#bai-mot
└scheme┘  └hostname┘└cổng┘└path  └query┘└fragment
```

- **Scheme** nêu giao thức như `https`.
- **Hostname** là tên dễ đọc của máy chủ.
- **Port** có thể được nêu tường minh hoặc dùng cổng mặc định.
- **Path** chọn tài nguyên; **query** mang tham số; **fragment** trỏ tới một phần trong tài liệu.

Python có thể tách URL để quan sát cấu trúc:

```python
from urllib.parse import urlsplit

phan = urlsplit("https://tin.example:443/khoa-hoc?lop=12#bai-mot")
assert phan.scheme == "https"
assert phan.hostname == "tin.example"
assert phan.port == 443
assert phan.path == "/khoa-hoc"
assert phan.query == "lop=12"
assert phan.fragment == "bai-mot"
```

## Tên miền tới máy chủ

Khi cần kết nối, ứng dụng dùng DNS để tìm địa chỉ IP tương ứng với hostname. Sau đó trình duyệt thiết lập kết nối tới máy chủ và gửi yêu cầu cho tài nguyên. Fragment giúp trình duyệt chọn vị trí trong tài liệu; nó thường không được gửi trong yêu cầu HTTP.

HTTPS dùng TLS để bảo vệ dữ liệu trên kết nối. DNS chỉ giúp tìm địa chỉ máy chủ; nó không tự mã hóa nội dung trang. Tên miền và nội dung trang cũng là hai khái niệm khác nhau.

## Tự kiểm tra

1. Phần nào mang tham số `lop=12`?
2. Thành phần nào giúp tìm IP từ tên máy chủ?
3. Fragment `#bai-mot` thường được xử lý ở đâu?

### Đáp án gợi ý

1. Query.
2. DNS.
3. Trong trình duyệt; thường không gửi như phần của yêu cầu HTTP.
