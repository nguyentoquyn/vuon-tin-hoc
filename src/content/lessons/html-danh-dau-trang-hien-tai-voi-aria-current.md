---
title: "Đánh dấu trang hiện tại trong thanh điều hướng"
summary: "Dùng aria-current để trạng thái đang xem có ý nghĩa với công cụ hỗ trợ."
grades: [10]
topic: "Trạng thái điều hướng web dễ nhận biết"
keywords: ["lớp 10", "aria-current", "HTML", "điều hướng", "trang hiện tại"]
---

## Mục tiêu

- Đánh dấu đúng một mục hiện tại trong một nhóm điều hướng.
- Chọn giá trị `page` khi mục chứa địa chỉ trang đang xem.
- Đồng bộ trạng thái được gắn cho công cụ hỗ trợ với dấu hiệu trực quan.

## Giải thích

Trang web thường làm nổi bật liên kết của trang đang mở. Khi thêm `aria-current="page"` vào liên kết đó, công cụ hỗ trợ có thể nhận ra ý nghĩa trạng thái. Có thể dùng chữ đậm, gạch dưới hoặc dấu hiệu trực quan tương ứng để người đọc nhìn thấy mục hiện tại.

Khi trang thay đổi, bỏ thuộc tính trên mục trước và đặt ở đúng mục mới trong cùng nhóm. `aria-current` mô tả vị trí hiện tại trong điều hướng. Các điều khiển có cơ chế chọn riêng cần dùng ngữ nghĩa phù hợp với điều khiển đó.

## Ví dụ

Trang thiết bị đang ở phần Nhật ký. Mục này có thuộc tính `aria-current="page"` và được gạch dưới trong giao diện.

```html
<nav aria-label="Thiết bị">
  <a href="/thiet-bi/danh-muc/">Danh mục</a>
  <a href="/thiet-bi/nhat-ky/" aria-current="page">Nhật ký</a>
  <a href="/thiet-bi/lien-he/">Liên hệ</a>
</nav>
```

## Luyện tập

1. Khi chuyển sang trang Liên hệ, thuộc tính cần di chuyển tới đâu?
2. Vì sao chỉ đổi màu của chữ “Nhật ký” chưa cho đủ thông tin trong mọi cách đọc?

## Đáp án gợi ý

1. Bỏ `aria-current="page"` khỏi Nhật ký và thêm vào liên kết Liên hệ.
2. Công cụ hỗ trợ có thể không suy ra ý nghĩa đang xem từ màu chữ. Thuộc tính nêu trạng thái trực tiếp và dấu gạch dưới hỗ trợ nhận biết trực quan.

Xem [cheatsheet của bài](/cheatsheet/html-danh-dau-trang-hien-tai-voi-aria-current/).
