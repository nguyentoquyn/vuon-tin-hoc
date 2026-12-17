---
title: "Thực hành CSS: Phân tích khung và khoảng cách"
summary: "Tin học 12 · Khung CSS: Mô hình hộp gồm nội dung, padding, border và
  margin. `box-sizing` ảnh hưởng cách tính kích thước; khoảng cách cần nhất quán
  để bố cục không tràn."
grades:
  - 12
topic: Tin học 12 · Khung CSS
keywords:
  - lớp 12
  - Tin học 12 · Khung CSS
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Thiết kế hai thẻ xếp dọc trong vùng 340 px. Chọn padding, border, margin và giải thích điều gì xảy ra khi màn hình chỉ rộng 300 px.

**Tiêu chí hoàn thành**

Hai thẻ không tràn ngang và khoảng cách có quy luật.

## Kiến thức trọng tâm

Mô hình hộp gồm nội dung, padding, border và margin. `box-sizing` ảnh hưởng cách tính kích thước; khoảng cách cần nhất quán để bố cục không tràn.

## Ví dụ có hướng giải

Một thẻ rộng 320 px với padding/border có thể lớn hơn dự tính nếu dùng content-box. Đặt border-box giúp tổng kích thước gần với chiều rộng khai báo.

## Gợi ý đáp án

Dùng width linh hoạt hoặc max-width:100%, box-sizing:border-box, khoảng cách vừa phải; thử ở 300 px. Không đặt chiều rộng cố định vượt khung.

## Sản phẩm và lưu ý

- Sơ đồ box model và ảnh layout ở hai độ rộng.
- Tên công cụ devtools tùy trình duyệt.
