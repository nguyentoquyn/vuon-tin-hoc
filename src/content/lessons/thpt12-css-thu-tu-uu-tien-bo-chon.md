---
title: Thứ tự ưu tiên của bộ chọn CSS
summary: Tìm nguyên nhân quy tắc không áp dụng bằng cascade, độ đặc hiệu và thứ tự khai báo.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - CSS
  - cascade
  - độ đặc hiệu
  - bộ chọn
---

## Sau bài này

- Giải thích cascade chọn khai báo áp dụng.
- So sánh sơ bộ độ đặc hiệu của phần tử, class và id.
- Sửa quy tắc xung đột bằng cách giảm trùng lặp thay vì lạm dụng `!important`.

## Ý tưởng cốt lõi

Khi nhiều quy tắc áp dụng cùng thuộc tính, cascade xét nguồn/vị thế, độ đặc hiệu và thứ tự. Thông thường selector có `id` đặc hiệu hơn class, class đặc hiệu hơn tên phần tử; nếu mức bằng nhau, khai báo sau thắng. `!important` làm thứ tự khó hiểu hơn và nên tránh trong bài tập nền tảng.

## Ví dụ có hướng giải

`p { color: navy; }`, `.intro { color: teal; }` và `#home .intro { color: purple; }` cùng khớp một đoạn. Quy tắc có id có độ đặc hiệu cao hơn; thêm quy tắc `p.intro` sau đó chưa chắc thắng.

Mở công cụ kiểm tra phần tử; xem các quy tắc cùng thuộc tính; xác định selector nào khớp và có bị gạch bỏ; so độ đặc hiệu; kiểm tra thứ tự; thu gọn selector để tránh nhiều ngoại lệ.

## Thử áp dụng

Nếu `p { color: black; }` và `.warning { color: maroon; }` cùng áp dụng lên `<p class="warning">`, màu nào thường được chọn?

### Gợi ý đáp án

Maroon, vì selector class có độ đặc hiệu cao hơn selector phần tử. Trường hợp nguồn, cascade layer hoặc khai báo quan trọng khác có thể bổ sung quy tắc; ở ví dụ cơ bản giả định cùng nguồn/layer.

## Tự rà soát

- Có thể giải thích vì sao khai báo bị gạch thay vì thêm `!important` ngay.
- Độ ưu tiên còn phụ thuộc cascade layer và nguồn; ví dụ này là quy tắc nhập môn với cùng bối cảnh.
