---
title: "CDN đưa nội dung web tới gần người xem"
summary: "Tìm hiểu máy chủ cache phân phối hình ảnh và tệp tĩnh nhanh hơn từ vị trí gần."
grades: [9]
topic: "Phân phối nội dung trên Internet"
keywords: ["lớp 9", "CDN", "cache", "web"]
---

## Sau bài này

- Mô tả CDN là mạng máy chủ phân phối nội dung ở nhiều vị trí.
- Giải thích cache giảm quãng đường tải cho nội dung phù hợp.
- Nêu lý do dữ liệu động hoặc mới cập nhật có thể chưa nằm trong cache.

## Bản sao gần nơi yêu cầu

CDN (Content Delivery Network) lưu các bản sao của nội dung tĩnh như ảnh, tệp CSS hoặc video. Khi trình duyệt yêu cầu, CDN có thể trả bản sao từ máy chủ gần hơn thay vì lần nào cũng lấy từ máy chủ gốc. Cache giúp giảm độ trễ và tải cho máy chủ gốc.

Không phải mọi nội dung đều có thể dùng chung cache. Trang chứa dữ liệu cá nhân cần quy tắc riêng để không trả nhầm nội dung người khác. Khi nội dung được cập nhật, cache có thể cần hết hạn hoặc làm mới theo cấu hình.

## Ví dụ

Một lớp truy cập cùng hình minh họa trong bài học. CDN có thể trả ảnh từ máy chủ gần khu vực lớp học; dữ liệu tài khoản cá nhân vẫn cần được lấy theo phiên phù hợp.

## Tự luyện

Vì sao trang web có thể vẫn hiển thị ảnh cũ ngay sau khi ảnh gốc được cập nhật?

### Đáp án gợi ý

Một bản sao cũ còn trong cache CDN hoặc trình duyệt và chưa hết hạn/làm mới.
