---
title: "Kiểm tra sự tồn tại bằng SQL EXISTS"
summary: "Lọc một bảng theo việc có hay không có bản ghi liên quan, không tạo hàng lặp do JOIN."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "EXISTS", "NOT EXISTS", "truy vấn con"]
---

## Sau bài này

- Giải thích được truy vấn con tương quan tham chiếu hàng của truy vấn ngoài.
- Dùng `EXISTS` để tìm hàng có bản ghi liên quan.
- Dùng `NOT EXISTS` để tìm hàng không có bản ghi liên quan.

## Có bản ghi phù hợp không?

Giả sử bảng `ThanhVien` lưu thành viên, còn `DangKy` lưu câu lạc bộ thành viên tham gia. Muốn tìm các thành viên đã đăng ký câu lạc bộ `ROBOT`, ta có thể kiểm tra xem truy vấn con có trả về ít nhất một hàng không:

```sql
CREATE TABLE ThanhVien(ma_tv TEXT PRIMARY KEY, ho_ten TEXT, lop TEXT);
CREATE TABLE CauLacBo(ma_clb TEXT PRIMARY KEY, ten_clb TEXT);
CREATE TABLE DangKy(ma_tv TEXT NOT NULL REFERENCES ThanhVien(ma_tv),
                    ma_clb TEXT NOT NULL REFERENCES CauLacBo(ma_clb),
                    PRIMARY KEY(ma_tv, ma_clb));
INSERT INTO ThanhVien VALUES ('TV01','An','11A'), ('TV02','Chi','11B'), ('TV03','Minh','11A');
INSERT INTO CauLacBo VALUES ('ROBOT','Robot'), ('TIN','Tin học');
INSERT INTO DangKy VALUES ('TV01','ROBOT'), ('TV02','TIN'), ('TV01','TIN');

SELECT t.ma_tv, t.ho_ten
FROM ThanhVien AS t
WHERE EXISTS (
    SELECT 1
    FROM DangKy AS d
    WHERE d.ma_tv = t.ma_tv
      AND d.ma_clb = 'ROBOT'
);
```

Điều kiện `d.ma_tv = t.ma_tv` nối truy vấn con với hàng hiện tại của `ThanhVien`. Đây là truy vấn con **tương quan**. `EXISTS` chỉ cần biết có hàng phù hợp hay không; phần `SELECT 1` không phải dữ liệu sẽ đưa ra kết quả ngoài.

## Tìm thành viên chưa đăng ký

Đổi sang `NOT EXISTS` để tìm thành viên không có đăng ký khớp:

```sql
SELECT t.ma_tv, t.ho_ten
FROM ThanhVien AS t
WHERE NOT EXISTS (
    SELECT 1
    FROM DangKy AS d
    WHERE d.ma_tv = t.ma_tv
      AND d.ma_clb = 'ROBOT'
);
```

Khác với JOIN, `EXISTS` không tạo thêm một hàng kết quả cho mỗi đăng ký khớp. Hệ quản trị có thể tối ưu truy vấn theo cách riêng; hãy dùng điều kiện khóa đúng và xem thử kết quả trên dữ liệu mẫu.

## Tự kiểm tra

1. Điều kiện nào nối truy vấn con với thành viên đang xét?
2. Dùng từ khóa nào để tìm thành viên không có đăng ký ROBOT?
3. Nếu một thành viên có ba hàng đăng ký ROBOT, `EXISTS` có đưa thành viên đó ra ba lần không?

### Đáp án gợi ý

1. `d.ma_tv = t.ma_tv`.
2. `NOT EXISTS`.
3. Không; nó chỉ kiểm tra có ít nhất một hàng phù hợp.
