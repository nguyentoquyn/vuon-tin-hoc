---
title: "DNS tìm máy chủ từ tên miền"
summary: "Tách tên máy chủ khỏi đường dẫn URL và theo dõi cách DNS giúp trình duyệt tìm địa chỉ mạng."
grades: [10]
topic: "Mạng máy tính và web"
keywords: ["lớp 10", "DNS", "tên miền", "địa chỉ IP", "URL", "máy chủ"]
---

## Sau bài này

- Tách phần tên máy chủ và đường dẫn trong một URL.
- Mô tả ở mức khái quát cách DNS tìm địa chỉ IP từ tên miền.
- Giải thích vì sao DNS không gửi nội dung trang web.

## URL có tên máy chủ và đường dẫn

Xét địa chỉ:

~~~text
https://thu-vien.example/tin/hoc-mang
~~~

Phần `https` cho biết cách kết nối; `thu-vien.example` là **tên máy chủ**; `/tin/hoc-mang` là đường dẫn tài nguyên trên máy chủ đó. Khi cần kết nối, thiết bị cần tìm địa chỉ mạng tương ứng với tên máy chủ. Dịch vụ **DNS** (hệ thống tên miền) giúp tra cứu tên thành một hay nhiều địa chỉ IP.

## Từ tên dễ nhớ đến địa chỉ mạng

Một cách mô tả đơn giản:

1. Trình duyệt kiểm tra thông tin DNS còn được lưu tạm trên thiết bị.
2. Nếu chưa có, thiết bị hỏi bộ phân giải DNS đang dùng.
3. Bộ phân giải có thể hỏi các máy chủ DNS liên quan theo cấu trúc phân cấp để tìm câu trả lời.
4. Địa chỉ IP được trả về và có thể được lưu tạm trong một khoảng thời gian.
5. Trình duyệt dùng địa chỉ đó để kết nối tới máy chủ; sau đó mới yêu cầu trang theo đường dẫn.

Vì vậy DNS trả lời câu hỏi “tên máy chủ này tra được địa chỉ nào?”, không trả lời “trang web có nội dung gì?”. Đường dẫn và phần còn lại của URL không phải nội dung cần tra trong DNS. Một tên miền cũng có thể trả về nhiều địa chỉ, và kết quả có thể thay đổi theo thời điểm hoặc vị trí mạng.

Trong bài học, miền `.example` và địa chỉ `203.0.113.10` chỉ là giá trị minh họa, không phải máy chủ thật để truy cập.

## Luyện tập

Với URL `https://hoc-tin.example/bai-hoc/dns?che-do=on-tap`, hãy xác định:

1. Tên máy chủ cần tra bằng DNS.
2. Đường dẫn trang.
3. DNS có trả về phần nội dung bài học hay không?

### Đáp án gợi ý

1. `hoc-tin.example`.
2. `/bai-hoc/dns`; phần `?che-do=on-tap` là dữ liệu truy vấn của URL, không phải tên máy chủ.
3. Không. DNS giúp tìm địa chỉ mạng; trình duyệt cần kết nối và gửi yêu cầu web để nhận nội dung.
