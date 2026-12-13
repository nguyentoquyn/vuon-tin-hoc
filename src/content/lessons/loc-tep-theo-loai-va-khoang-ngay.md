---
title: "Thu hẹp kết quả tìm tệp theo loại và ngày"
summary: "Kết hợp phạm vi thư mục, kiểu tệp và ngày sửa rồi kiểm tra lý do một mục bị lọc ra."
grades: [7]
topic: "Tìm tệp theo nhiều điều kiện"
keywords: ["lớp 7","tìm tệp","ngày sửa","loại tệp"]
---

## Sau bài này

- Đặt phạm vi tìm và chọn hai bộ lọc phù hợp với yêu cầu.
- Giải thích vì sao một tệp có tên đúng có thể vắng khỏi kết quả.

## Mỗi bộ lọc giữ lại một phần kết quả

Trình quản lý tệp có thể tìm theo tên rồi lọc theo kiểu hoặc khoảng ngày. Trước tiên, xác định nơi tìm, chẳng hạn thư mục của nhóm. Chọn loại tệp phù hợp. Khi dùng ngày, xem nhãn là ngày sửa, ngày tạo hay một trường khác, rồi đặt khoảng tương ứng.

Các bộ lọc kết hợp thường giữ lại những mục đáp ứng đồng thời mọi điều kiện. Khi không thấy tệp, gỡ từng bộ lọc để xác định điều kiện nào gây khác biệt. Có thể một tệp đã được sửa sau khoảng em nhớ, dù nó được tạo trong khoảng đó.

## Ví dụ

Em cần các ảnh `.png` có ngày sửa từ 10 đến 12 tháng 4 trong `HoiTrai`. Một ảnh `.jpg` ngày 11 và một `.png` ở `ThuNghiem` đều bị loại. Một `.png` ngày 12 trong `HoiTrai` hiện trong kết quả.

## Tự luyện

1. Trong `AmNhac` có `mau.png` sửa ngày 8 và `mau.pdf` sửa ngày 10. Chọn phạm vi này, loại ảnh và ngày sửa 9–11. Kết quả là gì?
2. Em chắc `bang-nhac.png` nằm đúng thư mục, nhưng sau khi lọc ngày thì vắng. Thử kiểm tra cách nào?

### Đáp án gợi ý

1. Không có mục nào. PNG nằm ngoài khoảng ngày, PDF nằm trong khoảng nhưng khác loại.
2. Gỡ bộ lọc ngày, tìm lại tệp, rồi kiểm tra đang dùng ngày tạo hay ngày sửa và khoảng ngày đã nhập.
