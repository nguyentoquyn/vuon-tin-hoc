---
title: "Giao dịch cơ sở dữ liệu: làm cùng nhau hoặc hủy"
summary: "Nhóm các bước cập nhật liên quan thành một giao dịch để tránh lưu trạng thái dở dang."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "giao dịch", "COMMIT", "ROLLBACK", "cơ sở dữ liệu"]
---

## Sau bài này

- Giải thích giao dịch như một nhóm thay đổi có liên quan.
- Phân biệt xác nhận thay đổi bằng `COMMIT` với hủy bằng `ROLLBACK`.
- Nêu được vì sao nhiều cập nhật cần được xem như một thao tác chung.

## Tránh trạng thái nửa chừng

Giả sử hệ thống đăng ký chỗ cho một buổi sinh hoạt. Cần giảm số chỗ còn trống **và** tạo bản ghi đăng ký. Nếu chỉ giảm chỗ rồi chương trình dừng trước khi tạo đăng ký, dữ liệu không còn khớp.

Một **giao dịch** nhóm các lệnh liên quan. Các hệ quản trị thường hỗ trợ dạng lệnh như:

```sql
CREATE TABLE SuKien(ma_su_kien TEXT PRIMARY KEY, so_cho INTEGER);
CREATE TABLE DangKy(ma_su_kien TEXT REFERENCES SuKien(ma_su_kien), ma_tv TEXT,
                   PRIMARY KEY(ma_su_kien, ma_tv));
INSERT INTO SuKien VALUES ('SK01', 1);

BEGIN;
UPDATE SuKien
SET so_cho = so_cho - 1
WHERE ma_su_kien = 'SK01' AND so_cho > 0;

-- Trong SQLite, changes() đếm các hàng vừa cập nhật.
INSERT INTO DangKy (ma_su_kien, ma_tv)
SELECT 'SK01', 'TV07' WHERE changes() = 1;
COMMIT;
SELECT * FROM SuKien;
SELECT COUNT(*) AS so_dang_ky FROM DangKy;
```

Nếu điều kiện cập nhật không khớp hoặc bước thêm đăng ký thất bại, ứng dụng cần hủy giao dịch bằng `ROLLBACK` thay vì xác nhận. Cú pháp cụ thể và cách phát hiện số hàng cập nhật khác nhau giữa hệ quản trị; đây là sơ đồ khái niệm.

## Xác nhận hay hủy

- `BEGIN` bắt đầu nhóm thay đổi (tên lệnh tùy hệ quản trị).
- `COMMIT` xác nhận để lưu các thay đổi.
- `ROLLBACK` hủy thay đổi chưa xác nhận.

Giao dịch giúp tránh trạng thái dở dang, nhưng không thay thế khóa, quyền truy cập, kiểm tra dữ liệu hay bản sao lưu. Khi học, hãy làm trên cơ sở dữ liệu giả và đọc cách hệ quản trị của lớp xử lý giao dịch.

## Thực hành và tự kiểm tra

Viết hai bước cần đi cùng nhau khi hủy lượt mượn thiết bị: tăng số lượng thiết bị còn sẵn và cập nhật trạng thái phiếu. Mô tả điều gì xảy ra nếu chỉ một bước được lưu.

1. Lệnh nào xác nhận nhóm cập nhật?
2. Nếu bước thứ hai thất bại trước khi xác nhận, dùng lệnh nào?
3. Vì sao đây là hai thay đổi cần được xử lý cùng nhau?

### Đáp án gợi ý

1. `COMMIT`.
2. `ROLLBACK`.
3. Để số lượng còn sẵn và trạng thái phiếu không mâu thuẫn.
