---
title: "Đọc số lượng điểm ảnh ở từng mức sáng"
summary: "Lập biểu đồ tần số của ảnh xám nhỏ và nhận ra thông tin vị trí đã bị bỏ khi đếm."
grades: [9]
topic: "Tần số mức sáng trong ảnh xám"
keywords: ["lớp 9","ảnh số","histogram mức sáng","tần số","điểm ảnh"]
---

## Mục tiêu

- Đếm đúng số điểm ảnh thuộc từng mức sáng.
- Dùng hai bố cục khác nhau để giải thích giới hạn của biểu đồ mức sáng.

## Giải thích

Mỗi điểm ảnh xám có một mức sáng. Để lập biểu đồ, dùng mức sáng trên trục ngang và số điểm ảnh trên trục đứng. Với ảnh dùng mức từ 0 đến 255, có thể đếm từng mức hoặc nhóm thành khoảng rõ ràng. Tổng số lượt đếm phải bằng tổng điểm ảnh đã chọn.

Biểu đồ mô tả mức sáng phổ biến và mức nào hiếm. Phép đếm bỏ tọa độ, nên hai ảnh xếp các đốm sáng khác nhau vẫn có thể có cùng biểu đồ.

## Ví dụ

Có hai ảnh đều dùng mức 0 và 255. Ảnh A có các hàng `0 0` và `255 255`. Ảnh B có các hàng `0 255` và `255 0`. Cả hai có hai điểm mức 0 và hai điểm mức 255, dù vệt sáng ở hai ảnh nằm khác nhau.

## Luyện tập

1. Ảnh có các hàng `0 128 128` và `255 0 128`. Đếm số điểm ở ba mức.
2. Muốn biết điểm sáng nhất thuộc hàng nào, cần xem thêm dữ liệu gì?

### Đáp án gợi ý

1. Mức 0 có 2 điểm, mức 128 có 3 điểm, mức 255 có 1 điểm.
2. Cần ảnh gốc hoặc bảng mức sáng có tọa độ. Biểu đồ tần số đã bỏ vị trí.

Xem [cheatsheet của bài](/cheatsheet/doc-bieu-do-muc-sang-anh-xam/).
