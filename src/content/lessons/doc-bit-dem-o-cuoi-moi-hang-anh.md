---
title: "Đọc bit đệm ở cuối hàng ảnh"
summary: "Tách bit điểm ảnh khỏi bit đệm khi một mô hình ảnh quy định mỗi hàng chiếm trọn số byte."
grades: [6]
topic: "Đóng gói hàng trong ảnh nhị phân"
keywords: ["lớp 6","điểm ảnh","bit đệm","hàng ảnh"]
---

## Sau bài này

- Tính số bit đệm trong một hàng của ảnh mẫu.
- Tách các hàng từ dãy byte và tô được các điểm ảnh đúng thứ tự.

## Mỗi hàng bắt đầu ở byte mới

Trong bài này, quy ước một điểm ảnh dùng một bit, đọc từ trái sang phải và từ hàng trên xuống. Mỗi hàng được đặt riêng vào một hoặc nhiều byte nguyên. Nếu số bit điểm ảnh chưa lấp hết byte cuối hàng, phần còn lại là **bit đệm**. Cách sắp xếp này là quy ước của mô hình đang học. Một định dạng ảnh thực tế có thể dùng cách khác.

Với ảnh rộng 9 điểm, mỗi hàng cần 9 bit ảnh và chiếm 2 byte, tức 16 bit. Vì thế bit thứ 10 đến bit thứ 16 của mỗi hàng được bỏ qua khi vẽ. Chiều rộng và chiều cao được báo riêng cùng dãy byte.

## Ví dụ

Ảnh rộng 5, cao 2 có hai byte `10110000 01001000`. Lấy 5 bit đầu của từng byte được `10110` và `01001`. Nếu `1` là ô tô, hàng trên tô cột 1, 3, 4 và hàng dưới tô cột 2, 5.

## Tự luyện

1. Ảnh rộng 7, cao 3 chiếm bao nhiêu byte theo quy ước? Có tổng cộng bao nhiêu bit đệm?
2. Ảnh rộng 4, cao 2 có dãy `01100000 10010000`. Viết hai hàng điểm ảnh.

### Đáp án gợi ý

1. Mỗi hàng chiếm 1 byte và có `8 − 7 = 1` bit đệm. Cả ảnh chiếm 3 byte và có 3 bit đệm.
2. Hai hàng là `0110` rồi `1001`. Điểm ảnh của hàng thứ hai bắt đầu ở byte thứ hai.
