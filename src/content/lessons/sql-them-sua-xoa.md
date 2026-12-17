---
title: "Thêm, sửa và xóa bản ghi bằng SQL"
summary: "Dùng INSERT, UPDATE và DELETE để thay đổi dữ liệu, đồng thời giới hạn đúng bản ghi bằng WHERE."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "INSERT", "UPDATE", "DELETE", "WHERE", "bản ghi"]
---

## Sau bài này

- Thêm một bản ghi bằng `INSERT`.
- Chỉnh sửa có điều kiện bằng `UPDATE` và `WHERE`.
- Xóa đúng bản ghi cần thiết và kiểm tra điều kiện trước khi thao tác.

## Thay đổi có chủ đích

Giả sử bảng `ThanhVien(ma_tv, ten_hien_thi, lop)` chỉ dùng dữ liệu giả. Có thể thêm thành viên, sửa lớp và xóa một đăng ký như sau:

```sql
CREATE TABLE ThanhVien(ma_tv TEXT PRIMARY KEY, ten_hien_thi TEXT, lop TEXT);
CREATE TABLE DangKy(ma_tv TEXT REFERENCES ThanhVien(ma_tv), ma_clb TEXT, PRIMARY KEY(ma_tv,ma_clb));

INSERT INTO ThanhVien (ma_tv, ten_hien_thi, lop)
VALUES ('TV07', 'Bạn G', '11A');
INSERT INTO DangKy VALUES ('TV07', 'ROBOT');

UPDATE ThanhVien
SET lop = '11B'
WHERE ma_tv = 'TV07';

DELETE FROM DangKy
WHERE ma_tv = 'TV07' AND ma_clb = 'ROBOT';
SELECT changes() AS so_dang_ky_da_xoa;
SELECT * FROM ThanhVien;
```

`WHERE` giới hạn hàng bị sửa hoặc xóa. Nếu bỏ `WHERE` trong `UPDATE`, mọi thành viên có thể bị chuyển lớp; nếu bỏ trong `DELETE`, toàn bộ bảng có thể bị xóa.

## Kiểm tra trước và sau

Trước khi chạy lệnh thay đổi:

1. Đọc điều kiện `WHERE` như một câu hỏi: “Hàng nào sẽ khớp?”
2. Nếu có thể, chạy `SELECT` với cùng điều kiện để xem trước các hàng.
3. Kiểm tra số hàng bị ảnh hưởng sau lệnh.
4. Dùng dữ liệu thử trong bản sao của cơ sở dữ liệu khi học.

Hệ quản trị và công cụ có thể hỗ trợ giao dịch `BEGIN`, `COMMIT`, `ROLLBACK` theo cú pháp riêng. Hãy theo hướng dẫn của môi trường đang dùng; không mặc định một lệnh giao dịch giống nhau trên mọi hệ quản trị.

## Thực hành: danh sách mượn sách giả

Tạo bảng `Muon(ma_phieu, ma_sach, trang_thai)` với mã giả. Thêm phiếu, đổi trạng thái từ “đang mượn” sang “đã trả”, rồi xóa đúng một phiếu thử. Trước mỗi lệnh, viết câu `SELECT` tương ứng để biết hàng nào sẽ bị tác động.

## Tự kiểm tra

1. Từ khóa nào thêm một bản ghi?
2. `UPDATE` thiếu `WHERE` có thể tác động thế nào?
3. Vì sao nên dùng mã giả trong bài tập?

### Đáp án gợi ý

1. `INSERT INTO`.
2. Cập nhật mọi hàng trong bảng.
3. Để thực hành cấu trúc và quy tắc mà không thu thập dữ liệu cá nhân thật.
