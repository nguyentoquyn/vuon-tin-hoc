---
title: "Cô lập chương trình để giảm rủi ro"
summary: "Giới hạn quyền truy cập tệp, mạng và tài nguyên khi chạy chương trình không đáng tin."
grades: [12]
topic: "An toàn phần mềm: sandbox và cô lập"
keywords: ["lớp 12", "sandbox", "cô lập", "tiến trình", "quyền truy cập"]
---

## Sau bài này

- Giải thích được mục tiêu của sandbox hoặc môi trường cô lập.
- Chọn quyền tối thiểu cần cấp cho một chương trình theo nhiệm vụ.
- Nêu được vì sao sandbox giảm rủi ro nhưng không bảo đảm an toàn tuyệt đối.

## Chạy chương trình trong phạm vi giới hạn

Một chương trình chạy với quyền của người dùng hoặc môi trường khởi chạy nó. Nếu chạy nhầm chương trình lạ bằng tài khoản có quyền đọc mọi tệp cá nhân, chương trình đó có thể truy cập nhiều dữ liệu hơn mức cần thiết.

**Sandbox** là một môi trường hạn chế những gì chương trình có thể làm. Tùy cách cấu hình, môi trường có thể giới hạn:

- Thư mục nào được đọc hoặc sửa.
- Việc có được kết nối Internet hay không.
- Thời gian chạy và lượng bộ nhớ được phép dùng.
- Quyền gọi thiết bị hoặc chương trình khác.

Ví dụ, chương trình chỉ cần tính toán một bảng số thì không cần quyền đọc thư mục ảnh cá nhân hay gửi dữ liệu ra mạng. Cấp quyền ít nhất đủ để hoàn thành nhiệm vụ gọi là nguyên tắc **đặc quyền tối thiểu**. Tài khoản người dùng riêng, máy ảo hoặc container cấu hình đúng có thể tạo lớp cách ly, nhưng mức bảo vệ khác nhau tùy công cụ và cách thiết lập.

Sandbox không phải chiếc khiên hoàn hảo. Lỗi cấu hình, lỗ hổng hoặc việc gắn thư mục chứa bí mật vào môi trường vẫn có thể làm lộ dữ liệu. Không chạy mã lạ từ Internet trên máy thật có tài khoản quan trọng. Trong lớp học, hãy dùng môi trường thử nghiệm do giáo viên chuẩn bị, bỏ qua dữ liệu cá nhân và không cấp quyền quản trị nếu nhiệm vụ không cần.

## Luyện tập: cấp quyền tối thiểu

Em cần chạy một chương trình mẫu chỉ đọc tệp dữ liệu giả trong thư mục thí nghiệm và tính tổng. Chương trình không cần Internet, không cần sửa tệp khác.

1. Nên cho phép chương trình truy cập thư mục nào?
2. Có cần bật mạng và quyền quản trị không?
3. Vì sao vẫn không nên dùng dữ liệu cá nhân thật trong thư mục thử nghiệm?

### Đáp án gợi ý

1. Chỉ thư mục thí nghiệm chứa dữ liệu giả và nơi cần ghi kết quả nếu có.
2. Không, vì nhiệm vụ không cần mạng hay quyền quản trị.
3. Sandbox giảm rủi ro nhưng cấu hình có thể sai hoặc có lỗ hổng; dữ liệu thật không cần thiết cho bài thử.
