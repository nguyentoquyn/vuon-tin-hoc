---
title: "Bố cục web co giãn với CSS"
summary: "Dùng lưới, kích thước linh hoạt và media query để một trang dễ đọc trên màn hình lớn lẫn nhỏ."
grades: [12]
topic: "Tạo trang web"
keywords: ["lớp 12", "HTML", "CSS", "responsive", "media query", "lưới"]
---

## Sau bài này

- Dùng lưới CSS để xếp các thẻ nội dung.
- Tránh chiều rộng cố định làm tràn trang trên màn hình hẹp.
- Thêm một media query để đổi bố cục theo chiều rộng cửa sổ.

## Bố cục thích ứng thay vì cố định

Trang chỉ định mọi khối rộng `900px` có thể tràn khỏi điện thoại. Thay vào đó, đặt giới hạn cho vùng đọc, dùng cột linh hoạt và để ảnh co theo khung.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<main class="trang">
  <h1>Câu lạc bộ lập trình</h1>
  <section class="the">
    <article><h2>Robot</h2><p>Thử cảm biến và động cơ.</p></article>
    <article><h2>Web</h2><p>Tạo trang giới thiệu nhóm.</p></article>
  </section>
</main>
```

```css
* { box-sizing: border-box; }
.trang { width: min(100% - 2rem, 64rem); margin-inline: auto; }
.the { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.the article { min-width: 0; padding: 1rem; }
img { max-width: 100%; height: auto; }

@media (max-width: 40rem) {
  .the { grid-template-columns: 1fr; }
}
```

Trên màn hình rộng, lưới có hai cột; dưới `40rem`, các thẻ xếp thành một cột. `minmax(0, 1fr)` và `min-width: 0` giúp nội dung dài không ép cột rộng hơn khung. Ảnh có `max-width: 100%` để không tràn.

## Kiểm tra bằng nhiều chiều rộng

Mở trang ở cửa sổ rộng, rồi thu hẹp dần. Kiểm tra xem tiêu đề bị cắt không, chữ có cần cuộn ngang không, ảnh có vượt khung không và các nút có còn dùng được bằng chuột lẫn bàn phím không. Media query là một quy tắc trình bày; nó không tự làm nội dung dễ hiểu hay biểu mẫu dễ dùng.

## Thực hành và tự kiểm tra

Thêm thẻ “Dữ liệu” vào lưới. Thử bỏ media query và quan sát, rồi bật lại. Đổi `40rem` thành một ngưỡng khác phù hợp với nội dung và giải thích lựa chọn.

1. Thẻ HTML nào tạo vùng nội dung chính trong ví dụ?
2. `grid-template-columns` thay đổi điều gì?
3. Vì sao nên thử trang ở nhiều chiều rộng?

### Đáp án gợi ý

1. `<main>`.
2. Số cột và cách chia không gian của lưới.
3. Để phát hiện tràn, chữ bị ép hoặc thành phần khó thao tác khi màn hình hẹp.
