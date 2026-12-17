---
title: "Tra nhanh – Bố cục CSS co giãn"
summary: "Checklist tạo lưới nội dung co lại trên màn hình hẹp mà không tràn ngang."
grades: [12]
topic: "Tạo trang web"
keywords: ["lớp 12", "CSS", "responsive", "media query", "grid", "HTML"]
lesson: "css-bo-cuc-co-gian"
---

## Checklist responsive

- Thêm `meta viewport` để trang dùng chiều rộng thiết bị.
- Dùng `%`, `rem`, `max-width` thay vì đặt mọi khối theo số pixel cố định.
- Ảnh: `max-width: 100%; height: auto`.
- Lưới: bắt đầu bằng cột linh hoạt; đổi thành một cột khi màn hình hẹp.
- Thử ở chiều rộng lớn và nhỏ; kiểm tra chữ, ảnh, nút và cuộn ngang.

```css
.the { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
img { max-width: 100%; height: auto; }
@media (max-width: 40rem) {
  .the { grid-template-columns: 1fr; }
}
```

Ôn [bài Bố cục web co giãn với CSS](/bai-hoc/css-bo-cuc-co-gian/) và [bài HTML/CSS cơ bản](/bai-hoc/html-css-trang-web/).
