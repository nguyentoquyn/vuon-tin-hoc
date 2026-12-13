---
title: "Khai báo kiểu cho từng nút trong biểu mẫu"
summary: "Chọn kiểu nút theo việc gửi biểu mẫu hay chỉ thao tác tại chỗ và dự đoán hành vi khi bấm."
grades: [9]
topic: "Hành vi của nút HTML trong biểu mẫu"
keywords: ["lớp 9","HTML","button","type","biểu mẫu"]
---

## Mục tiêu

- Đặt `type` rõ ràng theo vai trò của nút trong biểu mẫu.
- Xác định vì sao một nút xem trước có thể làm biểu mẫu bị gửi sớm.

## Giải thích

Một `<button>` bên trong biểu mẫu thông thường có thể trở thành nút gửi khi không khai báo kiểu. Dùng `type="submit"` cho thao tác gửi. Dùng `type="button"` cho thao tác tại chỗ như mở bản xem trước. Bản xem trước cần được lập trình riêng, vì `type="button"` chỉ khai báo kiểu hành vi mặc định của nút.

Nút `type="reset"` đưa các trường về giá trị ban đầu đã đặt. Nếu người dùng đã sửa nhiều mục, nút đó có thể làm họ mất phần vừa nhập. Đặt chữ trên nút sao cho người đọc biết tác động sẽ xảy ra.

## Ví dụ

~~~html
<form>
  <label for="tieu-de">Tiêu đề bản tin</label>
  <input id="tieu-de" name="tieu_de" required>
  <button type="button">Xem trước</button>
  <button type="submit">Gửi bản tin</button>
</form>
~~~

Mã khai báo hai vai trò riêng. Phần xem trước cần mã xử lý đi kèm.

## Luyện tập

1. Một nút `Thêm hàng` nằm trong biểu mẫu và chỉ thêm một hàng nhập liệu. Đặt `type` gì?
2. Nếu trường có giá trị ban đầu `Mây`, người dùng sửa thành `Nắng`, rồi bấm nút reset, trường trở về gì?

### Đáp án gợi ý

1. `type="button"`, sau đó gắn xử lý thêm hàng.
2. Trở về `Mây` vì đây là giá trị ban đầu.

Xem [cheatsheet của bài](/cheatsheet/html-chon-kieu-nut-trong-bieu-mau/).
