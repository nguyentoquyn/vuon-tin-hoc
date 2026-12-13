---
title: "Lần theo lỗi từ mã JavaScript đã rút gọn bằng source map"
summary: "Đối chiếu vị trí trong tệp triển khai với dòng nguồn dễ đọc khi gỡ lỗi."
grades: [9]
topic: "Ánh xạ mã triển khai về mã nguồn"
keywords: ["lớp 9","JavaScript","source map","gỡ lỗi","mã rút gọn"]
---

## Sau bài này
- Giải thích mã rút gọn dùng để giảm dung lượng tải.
- Dùng source map để tìm vị trí tương ứng trong mã nguồn.
- Nhận ra bản đồ nguồn cần được quản lý cùng bản phát hành.

## Bản triển khai không phải lúc nào cũng giống bản viết

Quá trình đóng gói có thể gộp nhiều tệp, đổi tên biến hoặc rút khoảng trắng. Stack trace khi đó trỏ tới dòng trong tệp triển khai khó đọc. Source map lưu quan hệ vị trí giữa mã sau biến đổi và mã nguồn ban đầu, để công cụ gỡ lỗi hiển thị gần hơn với đoạn người viết.

Source map phải khớp chính xác với phiên bản đã triển khai. Tệp map công khai cũng có thể tiết lộ tên tệp hoặc cấu trúc nguồn, nên dự án quyết định nơi phát hành và quyền truy cập.

## Ví dụ

Lỗi báo bundle.js dòng 1 cột 4820. DevTools đọc bản map đúng phiên bản và đưa con trỏ tới hàm cập nhật điểm ở src/game.js dòng 24.

## Luyện tập
1. Source map có thay đổi cách trình duyệt chạy mã rút gọn không?
2. Nếu map thuộc bản phát hành cũ, vị trí lỗi có thể dẫn tới đâu?

### Đáp án gợi ý
1. Không. Nó giúp công cụ ánh xạ vị trí để gỡ lỗi.
2. Tới dòng hoặc hàm không khớp, khiến người sửa tìm sai nguyên nhân.

Xem [cheatsheet của bài](/cheatsheet/source-map-lan-theo-ma-da-nen/).
