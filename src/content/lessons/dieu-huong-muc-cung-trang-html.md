---
title: "Tạo mục lục nhảy tới phần cần đọc trên cùng trang"
summary: "Ghép địa chỉ đoạn trong liên kết với ID của đề mục và kiểm tra bằng bàn phím."
grades: [9]
topic: "Tạo trang web"
keywords: ["lớp 9","HTML","fragment","id","mục lục","liên kết nội bộ"]
---

## Mục tiêu

- Đặt ID duy nhất cho một đề mục HTML.
- Tạo liên kết với địa chỉ dạng `#ten-muc`.
- Kiểm tra đích đến của từng mục bằng bàn phím.

## Nối tên mục với đích

Trình duyệt tìm phần tử có `id` khớp với phần sau dấu `#` của liên kết. Viết tên đề mục dễ hiểu trong chữ liên kết để người dùng có thể chọn ngay cả khi đọc danh sách liên kết tách khỏi đoạn xung quanh. Mỗi ID cần duy nhất trong tài liệu. Dùng chữ thường và dấu gạch ngang giúp đối chiếu bằng mắt.

## Ví dụ mục lục nội quy phòng máy

```html
<nav aria-label="Mục lục nội quy">
  <ul>
    <li><a href="#truoc-gio-hoc">Trước giờ học</a></li>
    <li><a href="#ket-thuc-gio-hoc">Kết thúc giờ học</a></li>
  </ul>
</nav>

<h2 id="truoc-gio-hoc">Trước giờ học</h2>
<p>Kiểm tra số hiệu máy và chuẩn bị bài cần mở.</p>

<h2 id="ket-thuc-gio-hoc">Kết thúc giờ học</h2>
<p>Lưu bài vào thư mục lớp rồi đăng xuất.</p>
```

Dùng Tab để đến liên kết “Kết thúc giờ học” rồi nhấn Enter. Quan sát trang đi đến đúng tiêu đề và tiêu đề vẫn nhìn thấy. Thử thêm bằng cách mở địa chỉ có phần `#ket-thuc-gio-hoc`.

## Thực hành

1. Thêm liên kết và tiêu đề cho mục “Khi báo sự cố” với ID `bao-su-co`.
2. Tìm lỗi trong `href="#truoc-gio-hoc"` nếu tiêu đề lại có `id="truoc-gio"`.
3. Với hai mục cùng dùng `id="noiquy"`, cần sửa những phần nào?

### Đáp án gợi ý

1. Thêm `<li><a href="#bao-su-co">Khi báo sự cố</a></li>` vào mục lục và `<h2 id="bao-su-co">Khi báo sự cố</h2>` trong nội dung.
2. Phần sau `#` và ID chưa khớp. Đổi một bên để cả hai cùng dùng một tên.
3. Tạo hai ID riêng, rồi cập nhật `href` của từng liên kết để trỏ đúng mục.

Xem [cheatsheet của bài](/cheatsheet/dieu-huong-muc-cung-trang-html/).
