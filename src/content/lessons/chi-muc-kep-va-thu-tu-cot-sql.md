---
title: "Chỉ mục ghép và thứ tự cột trong SQL"
summary: "Chọn thứ tự cột của chỉ mục nhiều trường theo các truy vấn thường dùng."
grades: [11]
topic: "Tổ chức và tối ưu cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "chỉ mục ghép", "composite index"]
---

## Sau bài này

- Giải thích chỉ mục ghép lưu khóa từ nhiều cột.
- Chọn thứ tự cột theo điều kiện lọc thường gặp.
- Nhận ra chỉ mục không bảo đảm mọi truy vấn đều nhanh hơn.

## Thứ tự cột tạo khác biệt

Giả sử bảng `DangKy` có nhiều lớp và thời điểm đăng ký. Chỉ mục ghép có thể giúp truy vấn lọc theo lớp rồi giới hạn thời gian:

```sql
CREATE TABLE DangKy(ma_hoc_sinh TEXT, ma_lop TEXT, ngay_dang_ky TEXT);
INSERT INTO DangKy VALUES ('A','L11A','2026-09-01'), ('B','L11B','2026-09-01'), ('C','L11A','2026-08-31');

CREATE INDEX idx_dangky_lop_ngay
ON DangKy(ma_lop, ngay_dang_ky);

SELECT ma_hoc_sinh
FROM DangKy
WHERE ma_lop = 'L11A'
  AND ngay_dang_ky >= '2026-09-01';
```

Với chỉ mục B-tree thông dụng, tiền tố bên trái thường quan trọng: chỉ mục `(ma_lop, ngay_dang_ky)` có thể hữu ích khi tìm theo `ma_lop`, nhưng không nhất thiết thay thế chỉ mục riêng cho truy vấn chỉ lọc `ngay_dang_ky`. Nhiều chỉ mục chiếm chỗ và làm thao tác thêm/sửa chậm hơn. Hãy xem kế hoạch thực thi và dữ liệu thật được phép dùng.

## Tự luyện

Truy vấn thường lọc `ma_lop` rồi `ngay_dang_ky`. Vì sao đặt `ma_lop` đầu tiên có thể hợp lý?

### Đáp án gợi ý

Nhiều giá trị được chia theo lớp trước; chỉ mục có thể tìm tiền tố lớp rồi thu hẹp ngày. Cần đo và xem kế hoạch trên hệ quản trị cụ thể.
