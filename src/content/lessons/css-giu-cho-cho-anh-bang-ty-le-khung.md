---
title: "Giữ chỗ cho ảnh bằng tỷ lệ khung"
summary: "Dự trữ chiều cao từ chiều rộng của khung để đoạn văn giữ vị trí khi ảnh hiện."
grades: [10]
topic: "Ổn định bố cục trước khi tải ảnh"
keywords: ["lớp 10","CSS","aspect-ratio","bố cục","tải ảnh"]
---

## Mục tiêu

- Tính chiều cao khung từ chiều rộng và tỷ lệ.
- Giải thích ảnh hưởng khi khung đã chiếm chỗ trước lúc ảnh tải xong.

## Giải thích

`aspect-ratio` khai báo tỷ lệ rộng trên cao ưu tiên của hộp. Khi chiều rộng đã biết còn chiều cao được để tự tính, tỷ lệ giúp tạo chiều cao ngay cả lúc chưa có ảnh. Văn bản phía sau có thể vào đúng vị trí sớm. Khung có thể chứa ảnh được đặt vừa bằng CSS. [MDN về aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio).

## Ví dụ

~~~css
.khung-anh {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
.khung-anh img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
~~~

Nếu vùng chứa rộng 320 px, khung cao 180 px. Văn bản phía sau có thể bắt đầu sau khoảng ấy ngay khi trang bố trí xong.

## Luyện tập

1. Khung `4 / 3` rộng 240 px thì cao bao nhiêu?
2. Nếu cả chiều rộng và chiều cao được đặt bằng giá trị cố định, việc bổ sung tỷ lệ có nhất thiết đổi kích thước thực tế không?

### Đáp án gợi ý

1. 180 px.
2. Không. Tỷ lệ giúp suy chiều còn lại khi ít nhất một chiều được để tự tính.

Xem [cheatsheet của bài](/cheatsheet/css-giu-cho-cho-anh-bang-ty-le-khung/).
