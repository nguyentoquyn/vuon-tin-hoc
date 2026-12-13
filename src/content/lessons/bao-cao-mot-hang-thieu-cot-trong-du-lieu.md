---
title: "Dò hàng lệch cột khi nối bảng văn bản"
summary: "Nhận ra một dấu phân cách mất có thể làm giá trị dồn vào cùng trường."
grades: [7]
topic: "Số trường mong đợi của mỗi hàng"
keywords: ["lớp 7","bảng văn bản","dấu phân cách","số trường"]
---

## Sau bài này

- Dùng số cột mong đợi để phát hiện dòng bất thường.
- Tìm dấu phân cách có thể bị thiếu dựa trên dạng dữ liệu đã cho.

## Kiến thức

Trong bảng văn bản mẫu, mỗi dòng có ba trường Mã, Loại, Số lượng, ngăn bằng dấu |. Nếu dòng thiếu một dấu, hai trường có thể nối thành một. Đếm số trường trước rồi so dạng của từng trường. Nhờ nguồn xác nhận khi có nhiều cách tách hợp lý.

## Ví dụ

Dòng mẫu N3|Gỗ|10 có ba trường. Dòng N4|Giấy12 có hai trường. Theo mẫu Loại là chữ và Số lượng là số, chỗ có thể thiếu dấu là giữa Giấy và 12.

## Tự luyện

1. Dòng N5|Kim loại| có đủ số trường không?
2. Dòng N6|A12 có thể tách thành A và 12. Em có tự sửa được không nếu A12 cũng là tên loại hợp lệ?

### Đáp án gợi ý

1. Có ba trường nếu tính trường rỗng cuối. Cần kiểm thông tin số lượng bị thiếu.
2. Chưa đủ căn cứ. Đối chiếu lại nguồn trước khi sửa.
