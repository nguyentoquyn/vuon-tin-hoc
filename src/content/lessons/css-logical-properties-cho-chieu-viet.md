---
title: "Logical properties theo hướng viết"
summary: "Viết khoảng cách và kích thước theo trục inline, block thay vì cố định trái, phải."
grades: [10]
topic: "CSS thích ứng với hướng nội dung"
keywords: ["lớp 10","CSS","logical properties","RTL","writing mode"]
---

## Sau bài này
- Phân biệt hướng vật lý với hướng logic trong CSS.
- Chuyển một khai báo trái/phải sang trục inline.
- Giải thích vì sao logical properties hỗ trợ nhiều hướng viết.

## Gắn kiểu với ý nghĩa thay vì cạnh màn hình

Thuộc tính vật lý như `margin-left` luôn chỉ cạnh trái. Thuộc tính logic mô tả vị trí theo luồng chữ: trục inline chạy theo hướng đọc, còn trục block chạy theo hướng xếp các dòng hoặc khối. Với văn bản trái-sang-phải, inline-start thường ở bên trái; với văn bản phải-sang-trái, inline-start thường ở bên phải.

~~~css
.article {
  margin-inline-start: 1rem;
  padding-block: 0.75rem;
  border-inline-start: 3px solid teal;
}
~~~

Khi hướng viết đổi sang phải-sang-trái, `margin-inline-start` và `border-inline-start` đi theo điểm bắt đầu mới. `padding-block` đặt khoảng đệm ở đầu và cuối trục block. Trục block có thể đổi hướng theo writing mode, nên logical properties hữu ích cả với bố cục dọc.

Không phải cứ thay chuỗi “left” bằng “start” là mọi bố cục đều đúng: hãy xét writing mode, hướng văn bản và mục tiêu trực quan. Logical properties được hỗ trợ rộng trong trình duyệt hiện đại, nhưng vẫn cần kiểm tra trình duyệt mục tiêu khi phục vụ môi trường cũ.

## Luyện tập
1. Trong văn bản `direction: rtl`, `margin-inline-start` thường nằm ở cạnh trái hay phải?
2. Muốn tạo đường viền ở phía bắt đầu của dòng nội dung, nên dùng `border-left` hay `border-inline-start`?

### Đáp án gợi ý
1. Thường ở cạnh phải, vì đó là điểm bắt đầu của luồng phải-sang-trái.
2. `border-inline-start`, để đường viền đi theo hướng viết.

Tham khảo: [MDN về logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values).

Xem [cheatsheet của bài](/cheatsheet/css-logical-properties-cho-chieu-viet/).
---