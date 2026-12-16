---
title: "Thực hành: Chuẩn hóa khoảng trắng trước khi tìm"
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

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 10 · Lệnh xử lí xâu.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Xử lí xâu cần thống nhất dữ liệu trước khi so sánh. Xóa khoảng trắng ngoài, chuẩn hóa chữ hoa/thường hoặc tách từ có thể giúp tìm kiếm ổn định, nhưng không được tự thay đổi nội dung có ý nghĩa.

## Ví dụ có hướng giải

`'  Tin học  '`.strip().lower() thành `tin học`. Giữ nguyên bản gốc nếu cần hiển thị đúng cách người dùng đã nhập.

## Nhiệm vụ luyện tập

Tìm tên “An” trong danh sách có `an`, ` An ` và `An Bình`; nêu quy tắc khớp chính xác và khớp một phần.

### Gợi ý đáp án

Chuẩn hóa bản dùng để so sánh bằng strip/lower. Khớp chính xác chỉ lấy `an`; tìm chuỗi con có thể lấy thêm `An Bình`. Cần chọn hành vi theo yêu cầu, không nhập nhằng.

## Tự rà soát

- Từ kết quả có thể giải thích quy tắc khớp đã dùng.
- Bảng đầu vào, bản chuẩn hóa và kết quả tìm.
- Bài luyện không dùng chuỗi chứa dữ liệu cá nhân.
