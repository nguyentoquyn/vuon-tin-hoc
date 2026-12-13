---
title: "Chọn cách ảnh nằm vừa trong khung cố định"
summary: "Dự đoán phần ảnh có thể bị cắt hoặc phần khung còn trống với object-fit."
grades: [9]
topic: "Vùng hiển thị ảnh trong khung CSS"
keywords: ["lớp 9","CSS","object-fit","contain","cover"]
---

## Mục tiêu

- Chọn `contain` hoặc `cover` theo yêu cầu xem trọn nội dung.
- Dự đoán chiều có thể bị cắt khi tỷ lệ của ảnh khác tỷ lệ khung.

## Giải thích

Đặt chiều rộng và chiều cao của ô ảnh trước. `object-fit: contain` giữ tỷ lệ và thu hoặc phóng ảnh để toàn bộ nội dung nằm trong ô. Ô có thể có vùng trống. `object-fit: cover` cũng giữ tỷ lệ nhưng phóng hoặc thu để ảnh phủ toàn bộ ô. Một phần ảnh có thể nằm ngoài vùng hiển thị. `object-position` chọn vị trí phần còn thấy, chẳng hạn canh giữa hoặc canh trên.

Phần tệp ảnh gốc giữ nguyên khi đổi kiểu hiển thị. [MDN về thuộc tính object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit).

## Ví dụ

Một ảnh đứng 200 × 300 được đưa vào khung ngang 160 × 90. `contain` cho ảnh 60 × 90, còn chỗ trống hai bên nếu canh giữa. `cover` cho ảnh rộng 160 px và cao 240 px trước khi giới hạn vùng nhìn. Vì khung chỉ cao 90 px nên phần ngoài theo chiều dọc bị khuất.

## Luyện tập

1. Trang cần hiện toàn bộ chữ trên một áp phích trong khung ảnh hẹp. Chọn `contain` hay `cover`?
2. Ảnh ngang 400 × 200 cần phủ khung vuông 100 × 100. Theo chiều nào ảnh có thể bị khuất?

### Đáp án gợi ý

1. Chọn `contain` và kiểm tra chữ còn đủ lớn để đọc.
2. Chiều ngang. Ảnh được hiển thị 200 × 100 trước khi khung giới hạn phần nhìn thấy.

Xem [cheatsheet của bài](/cheatsheet/css-chon-cach-anh-nam-trong-khung-object-fit/).
