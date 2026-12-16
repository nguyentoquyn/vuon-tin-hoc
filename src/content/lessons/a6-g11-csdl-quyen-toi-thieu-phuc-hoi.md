---
title: "Tình huống: Cấp quyền và phục hồi dữ liệu CSDL"
summary: "Tin học 11 · Bảo mật cơ sở dữ liệu: Bảo vệ cơ sở dữ liệu gồm xác thực,
  phân quyền, sao lưu và khả năng phục hồi. Người dùng chỉ nên có quyền cần cho
  nhiệm vụ; quyền quản trị cần giới hạn và theo dõi."
grades:
  - 11
topic: Tin học 11 · Bảo mật cơ sở dữ liệu
keywords:
  - lớp 11
  - Tin học 11 · Bảo mật cơ sở dữ liệu
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 · Bảo mật cơ sở dữ liệu.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Bảo vệ cơ sở dữ liệu gồm xác thực, phân quyền, sao lưu và khả năng phục hồi. Người dùng chỉ nên có quyền cần cho nhiệm vụ; quyền quản trị cần giới hạn và theo dõi.

## Ví dụ có hướng giải

Nhân viên chỉ cần xem danh sách mượn không cần quyền xóa bảng. Nhóm thử phục hồi bản sao trên môi trường riêng trước khi cập nhật hệ đang dùng.

## Nhiệm vụ luyện tập

Đặt quyền cho ba vai trò: người nhập, người xem báo cáo, quản trị; nêu quyền tối thiểu mỗi vai trò.

### Gợi ý đáp án

Người nhập thêm/sửa bản ghi được giao; người xem chỉ đọc truy vấn/báo cáo; quản trị quản lí schema/quyền và sao lưu. Rà lại tài khoản khi đổi vai trò.

## Tự rà soát

- Không dùng tài khoản quản trị chung cho thao tác thông thường.
- Ma trận vai trò–quyền và biên bản thử phục hồi giả lập.
- Không thực hiện trên CSDL sản xuất; làm với DBMS lớp và dữ liệu mẫu.
