---
title: "Gắn hình minh họa với chú thích bằng figure"
summary: "Đặt hình và phần chú thích trong cùng một nhóm có ý nghĩa trong HTML."
grades: [9]
topic: "Hình minh họa có chú thích ngữ nghĩa"
keywords: ["lớp 9","HTML","figure","figcaption","hình minh họa"]
---

## Mục tiêu

- Tạo một nhóm hình và chú thích bằng `figure` và `figcaption`.
- Viết chú thích bổ sung ngữ cảnh cho hình minh họa.

## Giải thích

`<figure>` gom một nội dung minh họa có thể hiểu như một khối riêng. Bên trong, `<figcaption>` cung cấp chú thích của khối và nằm đầu hoặc cuối. Ảnh trong khối có thể cần văn bản thay thế mô tả nội dung cần hiểu. Chú thích nhìn thấy có thể ghi tên hình, nguồn hoặc mối liên hệ với bài.

Đặt chú thích trong khối giúp người đọc thấy nó thuộc hình nào, nhất là khi hai hình được xếp sát nhau hoặc chuyển từ hai cột về một cột.

## Ví dụ

~~~html
<figure>
  <img src="so-do.svg" alt="Ba nút nối thành tam giác">
  <figcaption>Hình 1. Mạng mô phỏng của nhóm Mây.</figcaption>
</figure>
~~~

Văn bản thay thế mô tả các nút và kết nối. Chú thích cho biết tên mô hình và vị trí của hình trong bài.

## Luyện tập

1. Trang có hai hình riêng, mỗi hình một chú thích. Em bố trí bao nhiêu `figure` và bao nhiêu `figcaption`?
2. Nếu chuyển chú thích lên phía trên, đặt `figcaption` ở vị trí nào trong `figure`?

### Đáp án gợi ý

1. Hai `figure`, mỗi `figure` có một `figcaption` của đúng hình.
2. Đặt `figcaption` làm phần tử đầu của khối.

Xem [cheatsheet của bài](/cheatsheet/html-gan-hinh-va-chu-thich-bang-figure/).
