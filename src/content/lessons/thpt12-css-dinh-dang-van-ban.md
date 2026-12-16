---
title: Định dạng văn bản bằng CSS
summary: Điều chỉnh phông, cỡ, độ đậm, căn lề và khoảng dòng để tăng khả năng đọc.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - CSS
  - văn bản
  - phông chữ
  - dễ đọc
---

## Sau bài này

- Dùng một số thuộc tính chữ phổ biến.
- Chọn cỡ, chiều dài dòng và khoảng cách phù hợp.
- Giữ nội dung dễ đọc khi phóng to hoặc trên màn hình hẹp.

## Ý tưởng cốt lõi

Các thuộc tính như `font-family`, `font-size`, `font-weight`, `line-height` và `text-align` điều chỉnh chữ. Phông dự phòng giúp nội dung vẫn hiện khi phông chính không có. Căn đều hai bên có thể tạo khoảng trắng thất thường; độ dài dòng vừa phải và tương phản rõ thường hữu ích hơn trang trí dày.

## Ví dụ có hướng giải

Bài đọc trên điện thoại có thể dùng phông hệ thống, cỡ chữ khoảng 1rem, dòng 1.6 và vùng nội dung rộng tối đa. Tiêu đề có trọng lượng đậm hơn nhưng vẫn cần thứ bậc cấu trúc HTML rõ ràng.

Đặt phông và cỡ chữ nền; thử đoạn dài; điều chỉnh `line-height`; giới hạn chiều rộng; thêm trạng thái phóng to 200%; kiểm tra tiếng Việt dấu không cắt và các liên kết vẫn phân biệt được.

## Thử áp dụng

Nêu hai thuộc tính CSS giúp đoạn văn dài dễ đọc trên màn hình và một điều cần thử khi phóng to trang.

### Gợi ý đáp án

Có thể dùng `line-height` và `max-width`/`font-size`; khi phóng to, kiểm tra không mất nội dung, không xuất hiện cuộn ngang không cần thiết và tiêu đề không chồng lên đoạn.

## Tự rà soát

- Văn bản còn đọc được ở cỡ phóng lớn và không phụ thuộc riêng vào màu.
- Kiểm tra giấy phép phông chữ nếu đóng gói hoặc phân phối tệp phông cùng sản phẩm.
