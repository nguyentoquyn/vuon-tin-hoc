---
title: "Kết hợp các bảng bằng SQL JOIN"
summary: "Dùng khóa liên kết để truy vấn thông tin nằm ở nhiều bảng quan hệ."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "JOIN", "INNER JOIN", "LEFT JOIN", "khóa ngoại"]
---

## Sau bài này

- Giải thích vì sao cần nối bảng bằng một cột liên quan.
- Viết truy vấn INNER JOIN để lấy bản ghi khớp ở hai bảng.
- Phân biệt kết quả cơ bản của LEFT JOIN.

## Mỗi bảng lưu một loại đối tượng

Giả sử có bảng ThanhVien(ma_tv, ho_ten) và bảng DangKy(ma_tv, ma_clb). Cột ma_tv trong DangKy tham chiếu thành viên tương ứng. Muốn xem tên người cùng mã câu lạc bộ, cần kết hợp hai bảng theo cột này.

    SELECT ThanhVien.ho_ten, DangKy.ma_clb
    FROM ThanhVien
    INNER JOIN DangKy
      ON ThanhVien.ma_tv = DangKy.ma_tv;

INNER JOIN giữ các hàng có cặp khóa khớp ở cả hai bảng. Nếu thành viên chưa đăng ký câu lạc bộ, hàng của bạn ấy không xuất hiện trong kết quả trên.

## Giữ cả các hàng bên trái

    SELECT ThanhVien.ho_ten, DangKy.ma_clb
    FROM ThanhVien
    LEFT JOIN DangKy
      ON ThanhVien.ma_tv = DangKy.ma_tv;

LEFT JOIN giữ mọi hàng của ThanhVien. Nếu chưa có đăng ký khớp, các cột lấy từ DangKy nhận giá trị NULL. Có thể thêm WHERE DangKy.ma_tv IS NULL để tìm thành viên chưa đăng ký.

Luôn nối theo đúng khóa và kiểm tra số hàng kết quả. Nối nhầm hoặc bỏ điều kiện ON có thể nhân bản hàng do tích Descartes.

## Tự kiểm tra

1. INNER JOIN bỏ những thành viên nào trong ví dụ?
2. Với LEFT JOIN, ma_clb có thể là gì khi thành viên chưa đăng ký?
3. Điều kiện nào nêu cặp cột dùng để nối?

### Đáp án gợi ý

1. Thành viên không có hàng DangKy khớp.
2. NULL.
3. ON ThanhVien.ma_tv = DangKy.ma_tv.
