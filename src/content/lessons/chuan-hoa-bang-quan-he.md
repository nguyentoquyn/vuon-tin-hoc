---
title: "Chuẩn hóa bảng để giảm dữ liệu lặp"
summary: "Tách dữ liệu thành các bảng có khóa để tránh lỗi khi thêm, sửa hoặc xóa thông tin."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "chuẩn hóa", "bảng quan hệ", "khóa chính", "khóa ngoài", "dữ liệu lặp"]
---

## Sau bài này

- Nhận ra dữ liệu lặp và những lỗi cập nhật có thể phát sinh.
- Chọn khóa chính và khóa ngoài cho các bảng liên quan.
- Tách một bảng đăng ký thành bảng thành viên, câu lạc bộ và đăng ký.

## Một bảng lớn có thể chứa thông tin lặp

Giả sử ta lưu mỗi lần đăng ký thành một hàng:

```text
DangKy(ma_tv, ten_tv, ma_clb, ten_clb, ngay_dang_ky)
```

Nếu một thành viên đăng ký ba câu lạc bộ, tên của bạn ấy bị lặp ba lần. Nếu đổi tên câu lạc bộ, phải sửa mọi hàng liên quan; bỏ sót một hàng tạo ra hai cách viết cho cùng một mã. Xóa hàng đăng ký cuối cùng cũng có thể vô tình xóa mất thông tin câu lạc bộ.

## Tách theo đối tượng và quan hệ

Ta có thể tách:

- `ThanhVien(ma_tv, ten_tv)` — khóa chính là `ma_tv`.
- `CauLacBo(ma_clb, ten_clb)` — khóa chính là `ma_clb`.
- `DangKy(ma_tv, ma_clb, ngay_dang_ky)` — cặp `(ma_tv, ma_clb)` là khóa chính ghép; hai mã là khóa ngoài.

Tên thành viên phụ thuộc vào mã thành viên; tên câu lạc bộ phụ thuộc vào mã câu lạc bộ. Vì vậy chúng nằm ở bảng riêng. `DangKy` chỉ lưu mối quan hệ cùng ngày đăng ký.

**Chuẩn hóa** tổ chức dữ liệu để giảm lặp và tránh bất nhất. Một nguyên tắc đầu tiên là lưu giá trị nguyên tử trong mỗi ô, không nhét nhiều mã câu lạc bộ thành một chuỗi ngăn bằng dấu phẩy. Khi thuộc tính chỉ phụ thuộc vào một phần của khóa ghép, hãy cân nhắc tách nó về bảng đối tượng tương ứng.

## Thực hành: danh sách thiết bị mượn

Thiết kế dữ liệu cho học sinh mượn thiết bị. Xác định bảng học sinh, bảng thiết bị và bảng lượt mượn. Ghi khóa chính/khóa ngoài rồi thử cập nhật tên thiết bị một lần; bảng nào cần sửa?

## Tự kiểm tra

1. Vì sao không nên lưu `ten_clb` lặp ở mỗi lần đăng ký?
2. Khóa chính ghép của `DangKy` gồm những cột nào?
3. Tên câu lạc bộ được đặt ở bảng nào?

### Đáp án gợi ý

1. Tránh phải sửa nhiều hàng và nguy cơ các hàng không thống nhất.
2. `ma_tv` và `ma_clb`.
3. Bảng `CauLacBo`.
