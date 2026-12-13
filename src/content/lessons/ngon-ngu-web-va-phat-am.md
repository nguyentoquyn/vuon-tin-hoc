---
title: "Khai báo ngôn ngữ trang và đoạn trích trong HTML"
summary: "Đặt ngôn ngữ mặc định và đánh dấu đoạn đổi ngôn ngữ để công cụ hỗ trợ xử lý đúng chữ và cách đọc."
grades: [10]
topic: "Khả năng tiếp cận nội dung web"
keywords: ["lớp 10","HTML","lang","trình đọc màn hình","ngôn ngữ","phát âm"]
---

## Mục tiêu

- Đặt ngôn ngữ mặc định trên phần tử `html`.
- Khai báo ngôn ngữ khác cho cụm hoặc đoạn trích.
- Kiểm tra vùng kế thừa ngôn ngữ sau khi đánh dấu.

## Ngôn ngữ có phạm vi

`lang` trên `html` khai báo ngôn ngữ của tài liệu. Các phần tử bên trong kế thừa giá trị đó cho đến khi có khai báo gần hơn. Với một cụm trích dẫn bằng ngôn ngữ khác, đặt `lang` lên phần tử bao quanh đúng cụm. Công cụ đọc có thể dựa vào ngôn ngữ để chọn cách phát âm khi có giọng phù hợp. [W3C về khai báo ngôn ngữ HTML](https://www.w3.org/International/questions/qa-html-language-declarations)

## Ví dụ giới thiệu câu lạc bộ

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Câu lạc bộ đọc sách</title>
</head>
<body>
  <h1>Câu lạc bộ đọc sách</h1>
  <p>Câu chào bằng tiếng Pháp là <span lang="fr">Bonjour à tous</span>.</p>
  <p>Chúng ta gặp nhau vào thứ sáu.</p>
</body>
</html>
```

Cụm trong `span` dùng mã `fr`. Phần tiêu đề, lời giới thiệu và đoạn sau tiếp tục dùng `vi`. Để kiểm tra, xem ngôn ngữ của trang và phần tử trên công cụ trình duyệt. Có thể nghe thử bằng trình đọc màn hình hỗ trợ đổi giọng.

## Thực hành

1. Đánh dấu cụm “Library tour” trong câu “Sự kiện Library tour mở đăng ký” trên trang tiếng Việt.
2. Nếu đặt `lang="en"` lên cả thẻ `p` ở câu 1, phần tiếng Việt chịu ảnh hưởng gì?
3. Một trang tiếng Anh có một khối trích dẫn nhiều câu tiếng Việt. Đặt ngôn ngữ ở đâu?

### Đáp án gợi ý

1. Viết `Sự kiện <span lang="en">Library tour</span> mở đăng ký`.
2. Cả đoạn, gồm phần tiếng Việt, được khai báo là tiếng Anh. Nên thu hẹp phạm vi tới cụm trích dẫn.
3. Giữ `lang="en"` ở `html` và đặt `lang="vi"` lên khối bao quanh đoạn trích, chẳng hạn `blockquote`.

Xem [cheatsheet của bài](/cheatsheet/ngon-ngu-web-va-phat-am/).
