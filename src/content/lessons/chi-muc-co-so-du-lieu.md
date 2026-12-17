---
title: "Chỉ mục cơ sở dữ liệu giúp tìm nhanh"
summary: "Tìm hiểu cách chỉ mục tăng tốc một số truy vấn và vì sao nó cần thêm dung lượng, chi phí cập nhật."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "cơ sở dữ liệu", "chỉ mục", "INDEX", "SQL"]
---

## Sau bài này

- Giải thích chỉ mục như một cấu trúc tra cứu bổ trợ cho bảng.
- Tạo chỉ mục trên cột thường dùng trong điều kiện tìm kiếm.
- Cân nhắc tốc độ đọc với dung lượng và công cập nhật.

## Tra cứu bằng danh mục

Nếu cần tìm thành viên theo mã câu lạc bộ trong bảng `DangKy`, cơ sở dữ liệu có thể phải đọc nhiều hàng. Chỉ mục giống mục lục: nó lưu giá trị của một cột cùng thông tin giúp tìm các hàng tương ứng, nên một số truy vấn có thể bỏ qua nhiều hàng không cần thiết.

```sql
CREATE TABLE DangKy(ma_tv TEXT, ma_clb TEXT);
INSERT INTO DangKy VALUES ('TV01','ROBOT'), ('TV02','TIN'), ('TV03','ROBOT');

CREATE INDEX idx_dangky_ma_clb
ON DangKy (ma_clb);

SELECT ma_tv
FROM DangKy
WHERE ma_clb = 'ROBOT';
```

Chỉ mục không chứa bản sao đầy đủ của bảng. Hệ quản trị lưu cấu trúc tra cứu phụ; cách tổ chức cụ thể phụ thuộc hệ quản trị.

## Có chi phí đi kèm

- Truy vấn phù hợp có thể đọc ít hàng hơn.
- Chỉ mục dùng thêm bộ nhớ hoặc dung lượng lưu trữ.
- Khi thêm, sửa hoặc xóa hàng, hệ quản trị cũng phải duy trì chỉ mục.
- Tạo chỉ mục trên mọi cột không tự động làm mọi truy vấn nhanh hơn.

Khóa chính thường có chỉ mục do hệ quản trị tạo hoặc yêu cầu, nhưng chi tiết tùy hệ. Chỉ mục không thay thế khóa ngoại, điều kiện `WHERE` hay việc kiểm tra kết quả truy vấn.

## Tự kiểm tra

Một bảng nhật ký có hàng triệu bản ghi, giáo viên thường tra theo `ma_lop`. Hãy nêu cột có thể xem xét lập chỉ mục và hai điều cần cân nhắc.

1. Chỉ mục có làm truy vấn không có điều kiện tìm kiếm nhanh hơn chắc chắn không?
2. Vì sao thêm bản ghi có thể mất thêm công khi đã có chỉ mục?

### Đáp án gợi ý

1. Có thể xem xét `ma_lop`; chỉ mục có thể giúp truy vấn lọc theo cột đó.
2. Cấu trúc chỉ mục cần được cập nhật cùng dữ liệu.
