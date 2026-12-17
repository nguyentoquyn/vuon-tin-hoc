---
title: "Tạo và sử dụng bảng ảo (VIEW) trong SQL"
summary: "Lưu một truy vấn có tên để dùng lại và giới hạn các cột hiển thị cho một mục đích."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "VIEW", "khung nhìn", "truy vấn"]
---

## Sau bài này

- Giải thích khung nhìn là một truy vấn được đặt tên.
- Tạo và sử dụng một `VIEW` đơn giản.
- Phân biệt khung nhìn thông thường với bản sao dữ liệu lưu sẵn.

## Đặt tên cho truy vấn dùng lại

Giả sử giáo viên thường xem mã thành viên và câu lạc bộ đã đăng ký. Có thể lưu truy vấn thành khung nhìn:

```sql
CREATE TABLE DangKy(ma_tv TEXT, ma_clb TEXT);
INSERT INTO DangKy VALUES ('TV01','ROBOT'), ('TV02','TIN'), ('TV03','ROBOT');

CREATE VIEW DangKyHienThi AS
SELECT ma_tv, ma_clb
FROM DangKy;

SELECT ma_tv
FROM DangKyHienThi
WHERE ma_clb = 'ROBOT';
```

Khung nhìn thông thường hoạt động như một truy vấn có tên. Khi đọc `DangKyHienThi`, hệ quản trị lấy kết quả từ các bảng gốc theo định nghĩa của view; nó thường không lưu thêm bản sao đầy đủ của các hàng.

## Vì sao dùng khung nhìn?

- Giúp tái sử dụng một truy vấn nhiều lần.
- Có thể chỉ đưa ra các cột cần xem, giảm việc lặp lại câu lệnh dài.
- Có thể cấp quyền trên khung nhìn thay vì cho mọi người truy cập trực tiếp toàn bảng, tùy hệ quản trị.

Khả năng cập nhật dữ liệu qua `VIEW`, quyền truy cập và cú pháp xóa khung nhìn khác nhau giữa hệ quản trị. Không coi khung nhìn là cơ chế bảo mật hoàn chỉnh nếu chưa cấu hình quyền phù hợp.

## Tự kiểm tra

1. `VIEW` được tạo từ loại câu lệnh nào?
2. Khung nhìn thông thường có lưu bản sao đầy đủ của bảng không?
3. Vì sao có thể tạo view chỉ gồm mã thành viên và mã câu lạc bộ?

### Đáp án gợi ý

1. Một truy vấn `SELECT` được đặt tên bằng `CREATE VIEW`.
2. Thường không; nó lưu định nghĩa truy vấn. Materialized view là loại riêng tùy hệ quản trị.
3. Để dùng lại truy vấn hoặc chỉ hiển thị các cột phù hợp với mục đích.
