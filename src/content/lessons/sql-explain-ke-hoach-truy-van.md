---
title: "Đọc kế hoạch truy vấn bằng EXPLAIN"
summary: "Quan sát hệ quản trị định đọc bảng, dùng chỉ mục hay kết hợp dữ liệu thế nào."
grades: [11]
topic: "Phân tích và tối ưu truy vấn cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "EXPLAIN", "query plan", "chỉ mục"]
---

## Sau bài này

- Giải thích kế hoạch truy vấn là mô tả cách hệ quản trị thực thi một câu lệnh.
- Nhận ra một số thao tác như quét bảng hoặc tra chỉ mục.
- So sánh kế hoạch trước/sau một thay đổi mà không kết luận chỉ từ tên nút.

## Hỏi hệ quản trị sẽ làm gì

`EXPLAIN` yêu cầu hệ quản trị mô tả kế hoạch dự kiến cho truy vấn. Một kế hoạch có thể chứa quét bảng, tìm theo chỉ mục, lọc hoặc kết hợp bảng. Cú pháp và cách trình bày tùy sản phẩm; một lần quét toàn bảng không luôn là lỗi, nhất là khi bảng nhỏ hoặc cần lấy phần lớn hàng.

```sql
CREATE TABLE DangKy(ma_tv TEXT, ma_clb TEXT);
INSERT INTO DangKy VALUES ('TV01','ROBOT'), ('TV02','TIN'), ('TV03','ROBOT');

EXPLAIN QUERY PLAN
SELECT ma_tv
FROM DangKy
WHERE ma_clb = 'ROBOT';
```

Chỉ mục có thể giúp tìm một phần nhỏ dữ liệu, nhưng cần thêm dung lượng và chi phí cập nhật. Hãy so sánh với cùng dữ liệu, cùng truy vấn và quan sát thống kê thực tế nếu có quyền dùng chế độ phân tích. Không chạy lệnh đo trên hệ thống thật nếu chưa được phép.

## Tự luyện

Một truy vấn lấy gần như mọi hàng trong bảng nhỏ. Vì sao kế hoạch quét bảng có thể hợp lý?

### Đáp án gợi ý

Khi cần phần lớn dữ liệu, đọc tuần tự cả bảng có thể đơn giản và nhanh hơn đi qua chỉ mục rồi quay lại lấy từng hàng. Cần xem kế hoạch và phép đo trong bối cảnh cụ thể.
