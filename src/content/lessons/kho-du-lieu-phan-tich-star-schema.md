---
title: "Mô hình kho dữ liệu dạng sao"
summary: "Tách bảng sự kiện và các chiều mô tả để truy vấn báo cáo dễ hiểu."
grades: [12]
topic: "Mô hình dữ liệu phục vụ phân tích"
keywords: ["lớp 12", "data warehouse", "star schema", "fact", "dimension"]
---

## Sau bài này

- Phân biệt bảng sự kiện với bảng chiều.
- Xác định mức chi tiết của mỗi hàng trong bảng sự kiện.
- Nêu vì sao mô hình báo cáo có thể khác cơ sở dữ liệu giao dịch.

## Một bảng ở giữa, các chiều xung quanh

Kho dữ liệu thường lưu sự kiện đo được trong bảng fact, rồi nối tới các bảng dimension để mô tả thời gian, sản phẩm, lớp hoặc địa điểm. Ví dụ bán hàng:

```text
                 DimNgay
                    |
DimSanPham — FactBanHang — DimCuaHang
                    |
                 DimKhach
```

`FactBanHang` có thể chứa số lượng, số tiền và khóa tới các chiều. Trước khi thiết kế cần chốt **grain**: mỗi hàng biểu diễn một dòng sản phẩm trong một hóa đơn, hay cả hóa đơn? Nếu grain mơ hồ, phép cộng có thể đếm trùng. Các bảng chiều cung cấp nhãn để nhóm theo tháng, sản phẩm hoặc cửa hàng.

Mô hình sao tiện cho báo cáo nhưng thường lặp một số nhãn để truy vấn dễ hơn. Nó khác chuẩn hóa cho hệ thống giao dịch, nơi giảm lặp và giữ cập nhật nhất quán là ưu tiên. Phải xác định quy tắc lịch sử và cách xử lý mã đổi theo thời gian trước khi dùng dữ liệu báo cáo.

## Tự luyện

Nếu mỗi hàng fact là một dòng sản phẩm trong hóa đơn, số tiền hóa đơn có thể xuất hiện ở mấy dòng?

### Đáp án gợi ý

Có thể lặp trên nhiều dòng sản phẩm. Cần cộng đúng cột ở đúng grain hoặc thiết kế dữ liệu để không đếm trùng tổng hóa đơn.
