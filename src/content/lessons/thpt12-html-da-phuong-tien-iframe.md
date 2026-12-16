---
title: Chèn đa phương tiện và khung nội tuyến
summary: Nhúng hình, âm thanh, video hoặc nội dung ngoài với văn bản thay thế và kích thước phù hợp.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - HTML
  - ảnh
  - video
  - iframe
  - alt
---

## Sau bài này

- Chọn phần tử HTML phù hợp với loại phương tiện.
- Thêm văn bản thay thế hoặc tiêu đề cho nội dung nhúng.
- Kiểm tra quyền sử dụng, hiệu năng và trải nghiệm thiết bị nhỏ.

## Ý tưởng cốt lõi

Ảnh thường dùng `img` với `alt` mô tả ý nghĩa; video/âm thanh dùng phần tử tương ứng và cung cấp điều khiển. `iframe` hiển thị một trang khác trong khung, cần `title` mô tả nội dung và nguồn đáng tin. Nội dung nhúng có thể tải chậm, không hoạt động trên thiết bị hoặc truyền dữ liệu cho bên ngoài.

## Ví dụ có hướng giải

Trang câu lạc bộ dùng ảnh kính thiên văn có văn bản thay thế, video buổi quan sát có phụ đề hoặc bản chép lời, và bản đồ nhúng chỉ khi cần. Nếu ảnh chỉ trang trí, `alt` rỗng có thể ngăn đọc lặp không cần thiết.

Chọn tệp được phép dùng; viết mô tả phù hợp mục đích; đặt kích thước tối đa co giãn; thêm điều khiển/phụ đề khi cần; kiểm tra trên màn hình hẹp; xác nhận nhúng không tiết lộ vị trí hoặc dữ liệu người xem ngoài dự kiến.

## Thử áp dụng

Một ảnh minh họa sơ đồ Mặt Trời có chức năng truyền đạt dữ liệu. Viết nội dung `alt` tốt nên nêu gì?

### Gợi ý đáp án

Mô tả quan hệ/ý chính mà ảnh truyền đạt, chẳng hạn “Sơ đồ cho thấy các hành tinh quay quanh Mặt Trời theo quỹ đạo riêng”, không chỉ ghi “ảnh minh họa”. Nội dung thực tế phải khớp sơ đồ.

## Tự rà soát

- Người không nhìn thấy media vẫn hiểu chức năng/nội dung quan trọng.
- Không nhúng nội dung từ dịch vụ ngoài nếu chưa xem xét quyền riêng tư, cookie và quy định nhà trường.
