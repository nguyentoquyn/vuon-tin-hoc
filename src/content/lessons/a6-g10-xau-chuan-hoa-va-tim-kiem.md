---
title: "Chuẩn hóa khoảng trắng trước khi tìm"
summary: "Tin học 10 · Lệnh xử lí xâu: Xử lí xâu cần thống nhất dữ liệu trước
  khi so sánh. Xóa khoảng trắng ngoài, chuẩn hóa chữ hoa/thường hoặc tách từ có
  thể giúp tìm kiếm ổn định, nhưng không được tự thay đổi nội dung có ý nghĩa."
grades:
  - 10
topic: Tin học 10 · Lệnh xử lí xâu
keywords:
  - lớp 10
  - Tin học 10 · Lệnh xử lí xâu
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Tìm tên “An” trong danh sách có `an`, ` An ` và `An Bình`; nêu quy tắc khớp chính xác và khớp một phần.

**Tiêu chí hoàn thành**

Từ kết quả có thể giải thích quy tắc khớp đã dùng.

## Kiến thức trọng tâm

Xử lí xâu cần thống nhất dữ liệu trước khi so sánh. Xóa khoảng trắng ngoài, chuẩn hóa chữ hoa/thường hoặc tách từ có thể giúp tìm kiếm ổn định, nhưng không được tự thay đổi nội dung có ý nghĩa.

## Ví dụ có hướng giải

`'  Tin học  '`.strip().lower() thành `tin học`. Giữ nguyên bản gốc nếu cần hiển thị đúng cách người dùng đã nhập.

## Gợi ý đáp án

Chuẩn hóa bản dùng để so sánh bằng strip/lower. Khớp chính xác chỉ lấy `an`; tìm chuỗi con có thể lấy thêm `An Bình`. Cần chọn hành vi theo yêu cầu, không nhập nhằng.

## Sản phẩm và lưu ý

- Bảng đầu vào, bản chuẩn hóa và kết quả tìm.
- Bài luyện không dùng chuỗi chứa dữ liệu cá nhân.
