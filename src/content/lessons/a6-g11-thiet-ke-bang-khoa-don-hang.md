---
title: "Bài tập: Chuẩn hóa bảng đơn hàng và chọn khóa"
summary: "Tin học 11 ICT · Thiết kế bảng: Bảng quan hệ nên biểu diễn một loại
  đối tượng hoặc quan hệ, với cột đơn trị và khóa xác định hàng. Lặp tên mặt
  hàng/địa chỉ nhiều lần làm tăng nguy cơ cập nhật không nhất quán."
grades:
  - 11
topic: Tin học 11 ICT · Thiết kế bảng
keywords:
  - lớp 11
  - Tin học 11 ICT · Thiết kế bảng
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 ICT · Thiết kế bảng.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Bảng quan hệ nên biểu diễn một loại đối tượng hoặc quan hệ, với cột đơn trị và khóa xác định hàng. Lặp tên mặt hàng/địa chỉ nhiều lần làm tăng nguy cơ cập nhật không nhất quán.

## Ví dụ có hướng giải

Bảng đơn hàng chứa nhiều mặt hàng trong một ô cần tách thành DonHang và ChiTietDonHang; mã đơn kết hợp mã mặt hàng có thể nhận diện dòng chi tiết.

## Nhiệm vụ luyện tập

Thiết kế bảng cho đăng ký tham gia nhiều buổi câu lạc bộ, mỗi học sinh có thể tham gia nhiều buổi.

### Gợi ý đáp án

HocSinh, BuoiSinhHoat và ThamDu; khóa ThamDu có thể là cặp mã học sinh + mã buổi nếu không cho đăng ký trùng; thêm trạng thái nếu cần.

## Tự rà soát

- Một ô không chứa danh sách giá trị không thể truy vấn riêng.
- Lược đồ bảng có PK/FK và ba bản ghi mẫu.
- Bài thực hành cần đối chiếu bảng tạo trong DBMS của lớp.
