---
title: "Xác thực tài khoản và lưu mật khẩu an toàn"
summary: "Phân biệt xác thực với phân quyền và tìm hiểu vì sao hệ thống không nên lưu mật khẩu dạng văn bản."
grades: [9]
topic: "An toàn thông tin"
keywords: ["lớp 9", "xác thực", "phân quyền", "mật khẩu", "băm mật khẩu", "an toàn thông tin"]
---

## Sau bài này

- Phân biệt **xác thực** danh tính với **phân quyền** thao tác.
- Giải thích vì sao cơ sở dữ liệu không nên lưu mật khẩu đọc được.
- Mô tả ở mức khái niệm cách hệ thống kiểm tra mật khẩu bằng giá trị băm có muối.

## “Bạn là ai?” khác với “Bạn được làm gì?”

Khi đăng nhập, hệ thống cần **xác thực**: kiểm tra người dùng có chứng minh được danh tính của tài khoản hay không. Sau đó hệ thống kiểm tra **phân quyền**: tài khoản đó được xem hoặc sửa nội dung nào. Đăng nhập thành công không đồng nghĩa với quyền quản trị.

Mật khẩu là bí mật dùng để chứng minh quyền truy cập. Nếu hệ thống lưu nguyên văn mật khẩu, người xem trộm được dữ liệu có thể đọc ngay bí mật đó. Thay vào đó, hệ thống dùng một thuật toán băm mật khẩu phù hợp để tạo giá trị kiểm tra; khi đăng nhập, nó xử lý mật khẩu vừa nhập theo cùng quy trình rồi so sánh kết quả.

Quy trình an toàn thường thêm một giá trị ngẫu nhiên riêng cho từng tài khoản, gọi là **muối** (salt), trước khi tạo giá trị băm. Muối được lưu cùng dữ liệu kiểm tra, không phải mật khẩu. Nó khiến hai tài khoản dùng cùng mật khẩu vẫn có kết quả lưu khác nhau và làm các bảng tra có sẵn kém hiệu quả hơn. Hệ thống thực tế cần dùng thư viện chuyên dụng, được cấu hình phù hợp; không tự nghĩ ra thuật toán, không lưu mật khẩu rõ và không dùng hàm băm nhanh thông thường thay cho hàm chuyên cho mật khẩu.

Ở mức khái niệm:

~~~text
đăng ký:
    muối = tạo_giá_trị_ngẫu_nhiên()
    giá_trị_lưu = hàm_băm_mật_khẩu(chuỗi_mật_khẩu, muối)
    lưu(tên_tài_khoản, muối, giá_trị_lưu)

đăng nhập:
    giá_trị_nhập = hàm_băm_mật_khẩu(mật_khẩu_vừa_nhập, muối_đã_lưu)
    nếu giá_trị_nhập khớp giá_trị_lưu: xác thực thành công
~~~

Đây là sơ đồ ý tưởng, không phải mã dùng để xây dựng hệ thống đăng nhập. **Băm** một chiều khác với **mã hóa**: mã hóa được thiết kế để giải ngược bằng khóa, còn hệ thống kiểm tra mật khẩu không cần khôi phục mật khẩu gốc. Băm ở đây cũng khác với bảng băm dùng để tra cứu dữ liệu trong cấu trúc chương trình.

## Thực hành với dữ liệu giả

Một câu lạc bộ tạo ứng dụng đăng nhập cho tài khoản thử nghiệm. Hãy đánh giá ba phương án:

1. Lưu trực tiếp mật khẩu trong bảng.
2. Lưu một giá trị băm nhanh giống nhau cho mọi người dùng.
3. Dùng thư viện băm mật khẩu phù hợp và muối riêng cho từng tài khoản.

### Đáp án gợi ý

Phương án 3 phù hợp hơn: nó tránh lưu bí mật đọc được, dùng cách được thiết kế cho mật khẩu và tạo muối riêng. Phương án 1 lộ mật khẩu nếu dữ liệu bị xem trộm. Phương án 2 vẫn thiếu muối riêng và dùng cách băm không phù hợp. Trong bài thực hành, chỉ dùng tài khoản giả; không nhập hoặc chia sẻ mật khẩu thật.
