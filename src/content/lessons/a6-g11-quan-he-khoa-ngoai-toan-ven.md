---
title: "Bài tập: Phát hiện bản ghi mồ côi bằng khóa ngoài"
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

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 · Cơ sở dữ liệu quan hệ.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Khóa ngoài liên kết giá trị ở bảng con với khóa được phép ở bảng cha. Ràng buộc toàn vẹn ngăn bản ghi tham chiếu tới đối tượng không tồn tại.

## Ví dụ có hướng giải

LượtMượn có `ma_sach=S12`; nếu bảng Sách không có S12, lượt đó mồ côi. Cần sửa mã hoặc thêm bản ghi sách hợp lệ trước khi chấp nhận.

## Nhiệm vụ luyện tập

Trong bảng ThamGia có mã CLB `C09`, còn bảng CLB chỉ có C01 và C02. Nêu cách xử lí trước khi thêm ràng buộc.

### Gợi ý đáp án

Xác minh C09 là lỗi mã hay thiếu CLB; sửa dữ liệu theo nguồn đúng hoặc thêm bản ghi hợp lệ; không tạo CLB giả chỉ để hết lỗi.

## Tự rà soát

- Không xóa dữ liệu tùy tiện để làm sạch lỗi khóa.
- Bảng đối chiếu mã và danh sách bản ghi được xử lí.
- Thực hành với dữ liệu tổng hợp, không dùng hồ sơ học sinh thật.
