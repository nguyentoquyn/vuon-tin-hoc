---
title: "Chuẩn hóa bảng đơn hàng và chọn khóa"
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

## Nhiệm vụ của bạn

Thiết kế bảng cho đăng ký tham gia nhiều buổi câu lạc bộ, mỗi học sinh có thể tham gia nhiều buổi.

**Tiêu chí hoàn thành**

Một ô không chứa danh sách giá trị không thể truy vấn riêng.

## Kiến thức trọng tâm

Bảng quan hệ nên biểu diễn một loại đối tượng hoặc quan hệ, với cột đơn trị và khóa xác định hàng. Lặp tên mặt hàng/địa chỉ nhiều lần làm tăng nguy cơ cập nhật không nhất quán.

## Ví dụ có hướng giải

Bảng đơn hàng chứa nhiều mặt hàng trong một ô cần tách thành DonHang và ChiTietDonHang; mã đơn kết hợp mã mặt hàng có thể nhận diện dòng chi tiết.

## Gợi ý đáp án

HocSinh, BuoiSinhHoat và ThamDu; khóa ThamDu có thể là cặp mã học sinh + mã buổi nếu không cho đăng ký trùng; thêm trạng thái nếu cần.

## Sản phẩm và lưu ý

- Lược đồ bảng có PK/FK và ba bản ghi mẫu.
- Bài thực hành cần đối chiếu bảng tạo trong DBMS của lớp.
