---
title: "Bức tranh số ghép từ các ô màu"
summary: "Tìm hiểu cách một hình ảnh dạng điểm ảnh được tạo từ lưới ô vuông và mã màu đơn giản."
grades: [3]
topic: "Dữ liệu số và hình ảnh"
keywords: ["lớp 3", "hình ảnh số", "điểm ảnh", "lưới", "mã màu"]
---

## Sau bài này

- Giải thích được hình điểm ảnh gồm nhiều ô màu nhỏ.
- Đọc và tạo được hình đơn sắc bằng lưới ký hiệu.
- Nhận ra mỗi ký hiệu cần tương ứng với đúng một ô màu.

## Hình được ghép từ các điểm ảnh

Khi phóng to một hình nhỏ trên màn hình, ta có thể thấy các ô màu liền nhau. Mỗi ô là một **điểm ảnh**. Trong hình đen trắng đơn giản, ta quy ước `#` là ô đen và `.` là ô trắng. Mỗi dòng ký hiệu là một hàng của hình; mọi hàng cần có cùng số ký hiệu.

Ví dụ dưới đây dùng 5 cột và 5 hàng để tạo chữ T:

```text
#####
..#..
..#..
..#..
..#..
```

Đổi từng ký hiệu thành một ô vuông theo quy ước:

```text
⬛⬛⬛⬛⬛
⬜⬜⬛⬜⬜
⬜⬜⬛⬜⬜
⬜⬜⬛⬜⬜
⬜⬜⬛⬜⬜
```

Hình có 25 điểm ảnh. Nếu đọc thiếu một ký hiệu ở hàng thứ hai, các ô sau có thể bị lệch cột và chữ T nhìn sai.

## Thêm màu mà vẫn giữ quy ước

Ta có thể dùng `R` cho đỏ, `B` cho xanh dương và `.` cho trắng. Trước khi giải mã, luôn ghi rõ ký hiệu nào ứng với màu nào. Nếu hai người dùng quy ước khác nhau, cùng một dãy sẽ tạo ra hình khác.

## Thực hành: mã hóa một lá cờ

Vẽ lá cờ nhỏ trên lưới 5 × 5, chỉ dùng đen và trắng. Viết mỗi hàng thành năm ký hiệu `#` hoặc `.`. Đổi bài với bạn: bạn dùng bảng quy ước của em để vẽ lại, rồi so sánh hai hình.

## Tự kiểm tra

1. Trong mã `#..#`, có bao nhiêu ô điểm ảnh?
2. Nếu quy ước `#` là đen, ô `.` có màu gì?
3. Vì sao mọi hàng trong ví dụ cần có cùng số ký hiệu?

### Đáp án gợi ý

1. Bốn ô.
2. Trắng.
3. Để mỗi hàng có đủ cột và hình không bị lệch khi đổi ký hiệu thành ô màu.
