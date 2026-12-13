---
title: "Đánh dấu mã, phím và kết quả trong hướng dẫn HTML"
summary: "Chọn code, kbd hoặc samp theo vai trò của từng đoạn ngắn trong tài liệu kĩ thuật."
grades: [9]
topic: "Ngữ nghĩa của đoạn mã và hướng dẫn thao tác"
keywords: ["lớp 9","HTML","code","kbd","samp","hướng dẫn"]
---

## Mục tiêu

- Chọn phần tử phù hợp cho đoạn mã, thao tác người dùng và đầu ra.
- Đánh dấu một hướng dẫn có cả thao tác lẫn phản hồi màn hình.

## Giải thích

`<code>` đánh dấu đoạn mã như một tên hàm hoặc biểu thức. `<kbd>` đánh dấu đầu vào mà người đọc thực hiện, chẳng hạn một phím bấm. `<samp>` đánh dấu ví dụ về đầu ra của chương trình hoặc hệ thống. Chọn theo ý nghĩa của đoạn văn. Ba phần tử thường có kiểu chữ giống nhau nhưng làm rõ ba vai trò khác nhau.

Để hiển thị một đoạn mã nhiều dòng còn nguyên khoảng trắng, có thể đặt `<code>` trong `<pre>`. Các dấu có nghĩa đặc biệt trong HTML vẫn cần viết theo cách hiển thị ký tự, ví dụ `&amp;lt;` cho dấu nhỏ hơn.

## Ví dụ

~~~html
<p>Sau lệnh <code>print(3 + 4)</code>, nhấn <kbd>Enter</kbd>.
  Màn hình hiện <samp>7</samp>.</p>
~~~

Mỗi phần của câu được đánh dấu theo việc người đọc cần nhận ra trong hướng dẫn.

## Luyện tập

1. Khi hướng dẫn nhấn phím `Esc`, dùng thẻ nào quanh tên phím?
2. Câu cần nêu biểu thức `len(ds)` và kết quả hiển thị `5`. Gán thẻ cho từng đoạn.

### Đáp án gợi ý

1. `<kbd>Esc</kbd>`.
2. `<code>len(ds)</code>` cho biểu thức và `<samp>5</samp>` cho kết quả.

Xem [cheatsheet của bài](/cheatsheet/html-phan-loai-ma-phim-va-ket-qua-hien-thi/).
