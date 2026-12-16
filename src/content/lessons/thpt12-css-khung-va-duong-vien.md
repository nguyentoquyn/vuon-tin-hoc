---
title: Định dạng khung và đường viền bằng CSS
summary: Dùng viền, đệm, lề, kích thước và bo góc để phân nhóm nội dung mà không phá bố cục.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - CSS
  - khung
  - đường viền
  - box model
---

## Sau bài này

- Phân biệt content, padding, border và margin.
- Tạo khung nội dung bằng thuộc tính CSS cơ bản.
- Kiểm tra kích thước và tràn khi đổi chiều rộng màn hình.

## Ý tưởng cốt lõi

Mô hình hộp CSS gồm vùng nội dung, padding bên trong, border và margin bên ngoài. `box-sizing: border-box` tính padding/viền bên trong chiều rộng đã đặt, giúp bố cục dễ dự đoán. Viền dùng để phân tách có ý nghĩa; thêm nhiều khung đậm có thể làm trang nặng và khó quét.

## Ví dụ có hướng giải

Thẻ thông báo rộng 100%, padding 1rem, border 1px và margin-bottom 1rem. Nếu đặt width 100% theo cách hộp mặc định cộng thêm padding/viền, thẻ có thể rộng hơn vùng cha; `border-box` hạn chế điều đó.

Tạo một vùng cha co giãn; đặt padding để nội dung không sát viền; dùng border nhẹ; dùng margin tách thẻ; đặt `box-sizing: border-box`; thử ở màn hình nhỏ để thấy text-wrap và không cuộn ngang.

## Thử áp dụng

Trong mô hình hộp, phần nào tạo khoảng trống giữa chữ và đường viền, phần nào tạo khoảng cách ra ngoài khung?

### Gợi ý đáp án

Padding nằm giữa nội dung và border; margin tạo khoảng cách bên ngoài border với phần tử khác.

## Tự rà soát

- Phân biệt được padding với margin và tính được ảnh hưởng của viền lên kích thước.
- Tránh dùng viền/màu làm dấu hiệu cấu trúc duy nhất; giữ thứ bậc tiêu đề HTML.
