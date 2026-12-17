---
title: "Cơ sở dữ liệu cho câu lạc bộ trường"
summary: "Tổ chức hồ sơ thành các bảng có khóa, cập nhật dữ liệu và truy vấn danh sách theo điều kiện."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "cơ sở dữ liệu", "bảng", "khóa", "truy vấn", "dữ liệu"]
---

## Sau bài này

- Phân biệt được bảng, cột, bản ghi và khóa trong cơ sở dữ liệu quan hệ.
- Đọc được truy vấn lọc và kết nối dữ liệu từ nhiều bảng.
- Thiết kế được dữ liệu mẫu mà không thu thập thông tin cá nhân không cần thiết.

## Từ bảng đến mối liên hệ

Cơ sở dữ liệu quan hệ lưu dữ liệu trong các **bảng**. Mỗi cột biểu diễn một thuộc tính, mỗi hàng là một **bản ghi**. **Khóa chính** nhận diện duy nhất mỗi bản ghi. **Khóa ngoại** tham chiếu khóa chính hoặc một khóa duy nhất phù hợp trong cùng bảng hoặc bảng khác để biểu diễn mối liên hệ.

Với câu lạc bộ trường, ta có thể dùng ba bảng:

- `ThanhVien(ma_tv, ho_ten, lop)` — `ma_tv` là khóa chính.
- `CauLacBo(ma_clb, ten_clb)` — `ma_clb` là khóa chính.
- `DangKy(ma_tv, ma_clb)` — hai cột cùng tạo khóa chính; mỗi cột cũng là khóa ngoài tới bảng tương ứng.

Khóa chính ghép ở `DangKy` ngăn cùng một thành viên đăng ký câu lạc bộ đó hai lần, nhưng vẫn cho phép đăng ký câu lạc bộ khác.

## Lọc và kết nối bằng SQL

Truy vấn dưới đây lấy tên thành viên đăng ký câu lạc bộ có tên “Robot”:

```sql
CREATE TABLE ThanhVien(ma_tv TEXT PRIMARY KEY, ho_ten TEXT, lop TEXT);
CREATE TABLE CauLacBo(ma_clb TEXT PRIMARY KEY, ten_clb TEXT);
CREATE TABLE DangKy(ma_tv TEXT NOT NULL REFERENCES ThanhVien(ma_tv),
                    ma_clb TEXT NOT NULL REFERENCES CauLacBo(ma_clb),
                    PRIMARY KEY(ma_tv, ma_clb));
INSERT INTO ThanhVien VALUES ('TV01','An','11A'), ('TV02','Chi','11B'), ('TV03','Minh','11A');
INSERT INTO CauLacBo VALUES ('ROBOT','Robot'), ('TIN','Tin học');
INSERT INTO DangKy VALUES ('TV01','ROBOT'), ('TV02','TIN'), ('TV01','TIN');

SELECT tv.ho_ten
FROM ThanhVien AS tv
JOIN DangKy AS dk ON dk.ma_tv = tv.ma_tv
JOIN CauLacBo AS clb ON clb.ma_clb = dk.ma_clb
WHERE clb.ten_clb = 'Robot';
```

`JOIN` nối bản ghi có khóa tương ứng. `WHERE` lọc theo điều kiện; nếu bỏ điều kiện này, kết quả có thể chứa thành viên của mọi câu lạc bộ. Bí danh `tv`, `dk` và `clb` giúp viết ngắn tên bảng khi truy vấn nhiều bảng.

## Cập nhật và bảo vệ dữ liệu

Nếu xóa một thành viên đang có bản ghi đăng ký, cơ sở dữ liệu cần biết cách xử lý mối liên hệ để không tạo đăng ký “mồ côi”. Khóa ngoài giúp hệ thống phát hiện trường hợp như vậy. Tùy hệ quản trị, người thiết kế có thể từ chối xóa hoặc quy định hành động khác.

Trong bài tập, hãy tạo dữ liệu giả như “Bạn A” thay vì tên, số điện thoại hoặc địa chỉ thật. Chỉ lưu thông tin cần cho câu hỏi đang nghiên cứu; giới hạn người xem và xóa dữ liệu khi không còn cần. Một bảng hợp lệ không đồng nghĩa với việc được phép thu thập mọi thông tin.

## Thực hành: câu lạc bộ giả lập

Tạo ba bảng trên bằng dữ liệu giả. Thêm ba thành viên và hai câu lạc bộ. Tạo đăng ký để một thành viên tham gia cả hai câu lạc bộ, rồi chạy truy vấn lấy thành viên của “Robot”. Thử thêm một đăng ký với mã thành viên không tồn tại và quan sát khóa ngoài phản ứng thế nào.

## Tự kiểm tra

1. Khóa chính của `ThanhVien` dùng để làm gì?
2. Vì sao `DangKy` cần cả `ma_tv` và `ma_clb`?
3. Truy vấn muốn chỉ lấy câu lạc bộ Robot thì điều kiện nào thực hiện việc lọc?

### Đáp án gợi ý

1. Phân biệt mỗi thành viên bằng một mã duy nhất.
2. Mỗi đăng ký nối một thành viên với một câu lạc bộ; cặp mã còn ngăn bản ghi trùng.
3. `WHERE clb.ten_clb = 'Robot'`.
