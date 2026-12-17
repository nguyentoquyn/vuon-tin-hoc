---
title: "Tìm bản ghi không có dữ liệu tương ứng ở bảng cha"
summary: "Tin học 11 · Cơ sở dữ liệu quan hệ: Khóa ngoài liên kết giá trị ở bảng
  con với khóa được phép ở bảng cha. Ràng buộc toàn vẹn ngăn bản ghi tham chiếu
  tới đối tượng không tồn tại."
grades:
  - 11
topic: Tin học 11 · Cơ sở dữ liệu quan hệ
keywords:
  - lớp 11
  - Tin học 11 · Cơ sở dữ liệu quan hệ
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Trong bảng ThamGia có mã CLB `C09`, còn bảng CLB chỉ có C01 và C02. Nêu cách xử lí trước khi thêm ràng buộc.

**Tiêu chí hoàn thành**

Không xóa dữ liệu tùy tiện để làm sạch lỗi khóa.

## Kiến thức trọng tâm

Khóa ngoài liên kết giá trị ở bảng con với khóa được phép ở bảng cha. Ràng buộc toàn vẹn ngăn bản ghi tham chiếu tới đối tượng không tồn tại.

## Ví dụ có hướng giải

LượtMượn có `ma_sach=S12`; nếu bảng Sách không có S12, lượt đó mồ côi. Cần sửa mã hoặc thêm bản ghi sách hợp lệ trước khi chấp nhận.

## Gợi ý đáp án

Xác minh C09 là lỗi mã hay thiếu CLB; sửa dữ liệu theo nguồn đúng hoặc thêm bản ghi hợp lệ; không tạo CLB giả chỉ để hết lỗi.

## Sản phẩm và lưu ý

- Bảng đối chiếu mã và danh sách bản ghi được xử lí.
- Thực hành với dữ liệu tổng hợp, không dùng hồ sơ học sinh thật.
