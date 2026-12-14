---
title: Tạo quan hệ bằng khóa ngoài và giữ toàn vẹn dữ liệu
summary: Khóa ngoài bảo đảm một giá trị tham chiếu chỉ tới bản ghi tồn tại, nếu
  hệ quản trị bật kiểm tra ràng buộc.
grades:
  - 11
topic: Tin học 11 · Quan hệ cơ sở dữ liệu
keywords:
  - lớp 11
  - khóa ngoài
  - tham chiếu
  - toàn vẹn dữ liệu
  - liên kết bảng
---

## Sau bài này

- Giải thích được khóa ngoài tham chiếu khóa chính ở bảng khác.
- Phát hiện được bản ghi mồ côi hoặc mã tham chiếu không tồn tại.
- Chọn được cách xử lí cập nhật/xóa phù hợp với quan hệ.

## Ý tưởng chính

Khóa ngoài bảo đảm một giá trị tham chiếu chỉ tới bản ghi tồn tại, nếu hệ quản trị bật kiểm tra ràng buộc. Quy tắc xóa/sửa cần xét dữ liệu phụ thuộc: từ chối xóa, cập nhật theo hoặc xóa dây chuyền đều có tác động khác nhau. Không chọn hành động dây chuyền nếu chưa hiểu phạm vi.

## Ví dụ

LượtMuon.MaSach tham chiếu Sach.MaSach. Không thể thêm lượt mượn với MaSach “S999” nếu chưa có sách đó. Nếu sách đã có lượt mượn, hệ thống có thể chặn việc xóa để giữ lịch sử.

## Thực hành

Một học sinh còn đăng ký hoạt động A. Nêu điều gì xảy ra nếu xóa học sinh trước bản ghi đăng ký; chọn quy tắc phù hợp và giải thích.

## Gợi ý kiểm tra

Nếu cho phép xóa tự do, đăng ký sẽ tham chiếu mã không còn tồn tại. Có thể từ chối xóa khi còn đăng ký hoặc dùng quy trình hủy đăng ký có ghi nhận; tránh xóa dây chuyền làm mất lịch sử ngoài ý muốn.
