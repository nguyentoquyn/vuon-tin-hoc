---
title: "Mô hình máy khách và máy chủ"
summary: "Theo dõi vai trò của thiết bị yêu cầu dịch vụ và máy tính cung cấp dịch vụ."
grades: [8]
topic: "Mô hình khách–máy chủ"
keywords: ["lớp 8", "máy khách", "máy chủ", "dịch vụ mạng"]
---

## Sau bài này

- Phân biệt vai trò máy khách với máy chủ trong một tình huống.
- Mô tả chuỗi cơ bản: khách gửi yêu cầu, máy chủ xử lí rồi trả kết quả.
- Nhận ra một thiết bị có thể giữ vai trò khác nhau tùy hoạt động.

## Ai yêu cầu, ai cung cấp?

Trong mô hình **khách–máy chủ**, máy khách là ứng dụng hoặc thiết bị cần dùng một dịch vụ; máy chủ là máy tính hoặc hệ thống cung cấp dịch vụ đó. Ví dụ, trình duyệt trên máy tính lớp yêu cầu trang lịch học, còn máy chủ của dịch vụ gửi nội dung trang về để trình duyệt hiển thị.

```text
Trình duyệt (máy khách) ── yêu cầu trang lịch ──> Máy chủ
Trình duyệt (máy khách) <── nội dung trang ───── Máy chủ
```

Máy khách thường khởi đầu yêu cầu. Máy chủ có thể tiếp nhận nhiều yêu cầu và trả phần nội dung phù hợp. “Khách” và “chủ” là vai trò trong một hoạt động, không phải lúc nào cũng là tên cố định của một loại thiết bị. Một máy tính có thể yêu cầu tệp từ máy chủ trong lúc lại chia sẻ máy in cho thiết bị khác.

Nếu nội dung chỉ lưu trên thiết bị và đang mở ngoại tuyến, có thể không cần hỏi máy chủ từ xa. Nếu máy chủ hoặc đường truyền gặp sự cố, ứng dụng có thể chưa lấy được nội dung mới; điều đó không nhất thiết có nghĩa tệp đã mất khỏi thiết bị.

## Ví dụ: xem lịch học của lớp

1. Học sinh mở ứng dụng lịch trên máy tính bảng.
2. Ứng dụng gửi yêu cầu lấy lịch đã được chia sẻ.
3. Dịch vụ lớp học xử lí yêu cầu và trả dữ liệu lịch.
4. Ứng dụng hiện lịch trên màn hình.

Máy tính bảng và ứng dụng đóng vai trò máy khách; hệ thống cung cấp dữ liệu lịch đóng vai trò máy chủ.

## Thực hành: xác định hai vai trò

Một bạn dùng điện thoại mở trang tra cứu sách của thư viện trường. Trang trả về tên sách còn trên kệ.

1. Thiết bị/ứng dụng nào là máy khách?
2. Thành phần nào là máy chủ?
3. Nếu Wi‑Fi vẫn kết nối nhưng dịch vụ thư viện tạm ngừng, kết quả có thể ra sao?

### Đáp án gợi ý

1. Điện thoại và ứng dụng trình duyệt đang gửi yêu cầu.
2. Hệ thống của thư viện cung cấp dữ liệu sách.
3. Điện thoại có thể chưa lấy được kết quả mới dù vẫn nối Wi‑Fi; cần phân biệt lỗi dịch vụ với lỗi kết nối mạng.
