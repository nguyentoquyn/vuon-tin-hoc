---
title: "Đặt giới hạn cho cỡ chữ thích ứng bằng clamp"
summary: "Tính giá trị ưu tiên rồi so với hai cận để dự đoán cỡ chữ ở từng chiều rộng."
grades: [10]
topic: "Giá trị CSS thích ứng có cận dưới và trên"
keywords: ["lớp 10","CSS","clamp","cỡ chữ","rem","vw"]
---

## Mục tiêu

- Đọc đúng ba thành phần của clamp.
- Tính giá trị đầu ra với cỡ chữ gốc và chiều rộng cho sẵn.

## Giải thích

`clamp(min, uu_tien, max)` nhận một giá trị ưu tiên và giữ nó trong hai cận khi cận dưới nhỏ hơn hoặc bằng cận trên. Cỡ chữ có thể dùng `rem` cho phần co theo cỡ chữ gốc và `vw` cho phần thay đổi theo chiều rộng vùng xem. Sau khi đặt, kiểm tiêu đề dài ở các mức phóng chữ. [MDN về clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp).

## Ví dụ

~~~css
.tieu-de {
  font-size: clamp(1.25rem, calc(1rem + 1vw), 2rem);
}
~~~

Với 1 rem bằng 16 px, vùng xem 800 px cho 1 vw bằng 8 px. Giá trị ưu tiên 24 px nằm giữa 20 và 32 px, nên dùng 24 px.

## Luyện tập

1. Vùng xem 320 px cho giá trị ưu tiên bao nhiêu và dùng cỡ nào?
2. Ở chiều rộng 2.000 px và vẫn 1 rem bằng 16 px, cỡ chữ được dùng là bao nhiêu?

### Đáp án gợi ý

1. Ưu tiên 19,2 px, thấp hơn cận dưới nên dùng 20 px.
2. Ưu tiên 36 px, cao hơn cận trên nên dùng 32 px.

Xem [cheatsheet của bài](/cheatsheet/css-gioi-han-co-chu-thich-ung-bang-clamp/).
