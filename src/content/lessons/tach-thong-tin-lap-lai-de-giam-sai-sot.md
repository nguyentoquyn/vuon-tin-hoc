---
title: "Tách thông tin lặp lại để giảm nhầm lẫn"
summary: "Lưu mỗi mô tả ở một nơi rồi tham chiếu bằng mã thay vì chép lại nhiều lần."
grades: [5]
topic: "Tổ chức bảng dữ liệu gọn"
keywords: ["lớp 5","Tổ chức bảng dữ liệu gọn","tach thong tin lap lai de giam sai sot"]
---

## Mục tiêu
- Tìm mô tả bị lặp trong nhiều hàng.
- Đề xuất bảng riêng cho mục được dùng lại.
- Giải thích cách mã giúp cập nhật nhất quán.

## Giải thích
Nếu mỗi lượt mượn đều chép tên và địa chỉ của thư viện, cùng một thông tin xuất hiện rất nhiều lần. Khi đổi địa chỉ, có thể sửa thiếu vài hàng. Có thể lưu thông tin thư viện một lần ở bảng riêng rồi dùng mã tham chiếu. Cách tổ chức này giảm lặp và lỗi, nhưng cần giữ liên kết đúng.

## Ví dụ cụ thể
Bảng đơn hàng lưu mã khách C14; bảng khách hàng lưu tên một lần. Khi tên sửa đúng ở bảng khách, các đơn vẫn gắn với C14.

## Bài luyện tập
Ba lượt mượn đều lặp tên “Thư viện Hoa Sen” và địa chỉ. Nêu một cách tổ chức giúp sửa địa chỉ ở một chỗ.

### Đáp án
Tạo bảng thư viện với mã riêng, tên và địa chỉ; mỗi lượt mượn chỉ giữ mã thư viện để nối tới thông tin đó.

