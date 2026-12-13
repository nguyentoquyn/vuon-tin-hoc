---
title: "Ghi ngày và giờ bằng thẻ time"
summary: "Giữ cách viết ngày dễ đọc và đặt giá trị có cấu trúc cho phần mềm trong datetime."
grades: [9]
topic: "Ngày giờ có cấu trúc trong HTML"
keywords: ["lớp 9","HTML","time","datetime","ngày giờ"]
---

## Mục tiêu

- Đặt phần ngày đọc được và phần ngày có cấu trúc trong cùng một thẻ.
- Nhận ra lúc cần chỉ rõ độ lệch múi giờ.

## Giải thích

Thẻ `<time>` đánh dấu ngày hoặc giờ trong nội dung web. Thuộc tính `datetime` chứa cách viết chuẩn để phần mềm đọc, còn văn bản ở giữa thẻ có thể viết theo cách quen thuộc của người đọc. Ví dụ, ngày có dạng `YYYY-MM-DD` trong thuộc tính. Với một thời điểm cần hiểu được ở nơi khác, dùng ngày, giờ và độ lệch so với UTC.

Giá trị trong thuộc tính cần diễn tả cùng ngày hoặc thời điểm với chữ hiển thị. [Cách viết giá trị datetime trong HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time).

## Ví dụ

~~~html
<p>Gặp nhóm vào <time datetime="2027-01-12T14:30:00+07:00">14 giờ 30 ngày 12/1</time>.</p>
~~~

Người đọc thấy giờ theo cách quen thuộc. Phần mềm lấy đủ năm, tháng, ngày, giờ và độ lệch `+07:00` từ thuộc tính.

## Luyện tập

1. Đánh dấu chữ `ngày 3 tháng 2 năm 2027` bằng một thẻ `time` ghi ngày đầy đủ.
2. Khi giờ `09:00` được gửi tới người ở nhiều múi giờ, nên thêm phần nào vào giá trị thời điểm?

### Đáp án gợi ý

1. `<time datetime="2027-02-03">ngày 3 tháng 2 năm 2027</time>`.
2. Thêm ngày đầy đủ và độ lệch múi giờ của người công bố, ví dụ `2027-02-03T09:00:00+07:00`.

Xem [cheatsheet của bài](/cheatsheet/html-ghi-thoi-diem-voi-the-time/).
