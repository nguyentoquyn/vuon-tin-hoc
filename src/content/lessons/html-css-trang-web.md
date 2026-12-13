---
title: "Tạo trang web tĩnh bằng HTML và CSS"
summary: "Xây một trang giới thiệu câu lạc bộ với cấu trúc HTML, liên kết, ảnh, biểu mẫu và kiểu trình bày CSS."
grades: [12]
topic: "Tạo trang web"
keywords: ["lớp 12", "HTML", "CSS", "trang web", "biểu mẫu", "ICT"]
---

## Sau bài này

- Phân biệt được HTML dùng để tổ chức nội dung và CSS dùng để định kiểu.
- Tạo được trang HTML có cấu trúc, liên kết, ảnh và biểu mẫu đơn giản.
- Chọn được kiểu trình bày dễ đọc trên màn hình rộng và hẹp.

## HTML dựng cấu trúc, CSS định kiểu

HTML dùng các phần tử để mô tả ý nghĩa nội dung như tiêu đề, điều hướng, phần chính và biểu mẫu. CSS quy định màu sắc, phông chữ, khoảng cách, viền và cách nội dung xếp trên màn hình. Trình duyệt đọc hai phần này để hiển thị trang.

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Câu lạc bộ thiên văn</title>
  <style>
    body { font-family: sans-serif; max-width: 42rem; margin: 2rem auto; padding: 0 1rem; }
    img { max-width: 100%; height: auto; }
  </style>
</head>
<body>
  <header><h1>Câu lạc bộ thiên văn</h1></header>
  <nav><a href="lich.html">Lịch sinh hoạt</a></nav>
  <main>
    <p>Cùng quan sát bầu trời đêm.</p>
    <img src="kinh-thien-van.jpg" alt="Kính thiên văn trong sân trường">
    <form>
      <label for="ten">Tên nhóm</label>
      <input id="ten" name="ten">
      <button type="submit">Gửi</button>
    </form>
  </main>
</body>
</html>
```

Phần tử `<h1>` biểu thị tiêu đề chính; `<nav>` gom liên kết điều hướng; `<main>` chứa nội dung trung tâm. Thuộc tính `href` trỏ tới trang khác. `alt` mô tả ảnh khi không tải được và giúp người dùng trình đọc màn hình hiểu nội dung ảnh.

## Chọn CSS có thể đọc

Trong ví dụ, `body` là bộ chọn phần tử; `img` áp dụng kiểu cho mọi ảnh. Quy tắc `max-width: 100%` giúp ảnh co lại nếu khung nhỏ hơn ảnh gốc. Nếu chữ và nền có độ sáng gần nhau, nội dung khó đọc; hãy chọn màu có độ tương phản rõ, cỡ chữ vừa phải và khoảng cách đủ thoáng.

Có thể đặt CSS trong phần `<style>` như ví dụ hoặc trong tệp riêng. Dùng thẻ HTML theo ý nghĩa thay vì chọn thẻ chỉ vì kiểu mặc định của nó; kiểu trình bày nên do CSS quyết định.

## Biểu mẫu tĩnh có giới hạn

Biểu mẫu trong ví dụ cho phép người dùng nhập tên và bấm gửi. Bản HTML tĩnh này **chưa lưu đăng ký vào cơ sở dữ liệu**. Muốn lưu dữ liệu cần có dịch vụ xử lý ở phía máy chủ hoặc một nền tảng khác đã được cấu hình. Không đưa dữ liệu cá nhân thật vào biểu mẫu thử nghiệm chưa có bảo vệ.

## Thực hành: hai trang cho một câu lạc bộ

Tạo trang giới thiệu và trang lịch sinh hoạt. Thêm liên kết qua lại, tiêu đề, một ảnh có văn bản `alt`, và biểu mẫu minh họa. Thử mở trên màn hình hẹp; kiểm tra ảnh không tràn, liên kết mở đúng trang, nhãn biểu mẫu đi cùng ô nhập.

## Tự kiểm tra

1. HTML và CSS có vai trò gì khác nhau?
2. `href` trong liên kết làm gì?
3. Vì sao ảnh nội dung cần `alt`?
4. Bấm nút gửi trong ví dụ có tự lưu dữ liệu vào cơ sở dữ liệu không?

### Đáp án gợi ý

1. HTML tổ chức cấu trúc và ý nghĩa; CSS điều chỉnh cách trình bày.
2. Chỉ ra địa chỉ đích mà liên kết mở.
3. Để mô tả ảnh khi ảnh không hiện và hỗ trợ công nghệ đọc màn hình.
4. Không. Cần một dịch vụ hoặc nền tảng nhận và lưu dữ liệu.
