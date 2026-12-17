---
title: "Hiện bàn phím số khi nhập mã trong biểu mẫu HTML"
summary: "Dùng inputmode cho ô mã cần giữ số 0 đầu và kiểm tra nội dung bằng quy tắc riêng."
grades: [9]
topic: "Gợi ý phương thức nhập mã trên thiết bị"
keywords: ["lớp 9","HTML","inputmode","mã số","bàn phím ảo"]
---

## Mục tiêu

- Khai báo ô văn bản với bàn phím gợi ý cho dữ liệu toàn chữ số.
- Xác định kiểm tra riêng để bảo đảm mã đúng độ dài.

## Giải thích

Một mã kệ như `0047` gồm các ký tự số và có thể cần giữ từng ký tự đầu. Dùng `type="text"` để mục nhập mang kiểu văn bản. `inputmode="numeric"` gợi ý bàn phím ảo thiên về chữ số trên thiết bị có bàn phím ảo. Người dùng vẫn có thể dán nội dung khác. Biểu mẫu có thể dùng `pattern` và `required` để kiểm mẫu phía trình duyệt. Hệ thống nhận dữ liệu cần kiểm lại nếu biểu mẫu có kết nối máy chủ.

Mục đích của `inputmode` là hỗ trợ nhập liệu. [MDN về inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode).

## Ví dụ

~~~html
<label for="ma-ke">Mã kệ gồm bốn chữ số</label>
<input id="ma-ke" name="ma_ke" type="text"
       inputmode="numeric" pattern="[0-9]{4}" required>
~~~

`0047` khớp mẫu và được xem như chuỗi bốn ký tự. Chuỗi `4B72` không khớp yêu cầu bốn chữ số.

## Luyện tập

1. Một mã có `0012`. Khi lưu, nên giữ kiểu gì để giữ được hai số 0 đầu?
2. Nếu chỉ viết thêm `inputmode="numeric"`, nội dung `ABCD` dán vào có chắc chắn bị ngăn khi gửi không?

### Đáp án gợi ý

1. Giữ kiểu chuỗi ký tự, ví dụ `'0012'`.
2. Không có bảo đảm ấy. Cần quy tắc kiểm như `pattern="[0-9]{4}"` và kiểm dữ liệu ở nơi nhận khi có máy chủ.

Xem [cheatsheet của bài](/cheatsheet/html-goi-y-ban-phim-so-voi-inputmode/).
