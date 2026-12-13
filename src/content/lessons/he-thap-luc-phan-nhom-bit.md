---
title: "Đọc hệ thập lục phân bằng cách nhóm bit"
summary: "Dùng bốn bit cho mỗi chữ số thập lục phân để đọc byte và mẫu dữ liệu ngắn gọn."
grades: [9]
topic: "Hệ thập lục phân và biểu diễn dữ liệu"
keywords: ["lớp 9","hệ thập lục phân","hex","byte","nhóm bit"]
---

## Mục tiêu

- Giải thích vì sao một chữ số hệ 16 tương ứng bốn bit.
- Đổi một nhóm nhị phân 8 bit thành hai chữ số hệ 16.
- Đọc một byte viết dưới dạng 0xNN.

## Giải thích

Hệ thập lục phân dùng 16 ký hiệu: 0–9 và A–F, trong đó A là 10, …, F là 15. Một nhóm 4 bit có đúng 16 mẫu từ 0000 đến 1111, nên mỗi nhóm có thể viết gọn thành một chữ số hex. Một byte gồm 8 bit, vì vậy thường viết bằng hai chữ số hex.

Đổi nhanh từ nhị phân sang hex bằng cách tách bit từ phải sang trái thành nhóm 4. Nếu nhóm bên trái chưa đủ bốn bit, thêm số 0 ở đầu. Hex chỉ là cách viết gọn của cùng dữ liệu; nó không tự mã hóa hay bảo mật dữ liệu.

## Ví dụ

~~~text
1101 0101₂
  D    5
= 0xD5
~~~

D = 13, nên giá trị thập phân là 13 × 16 + 5 = 213. Tiền tố 0x báo rằng các chữ số tiếp theo được đọc ở hệ 16.

## Luyện tập

1. Đổi 1010 0011₂ thành hex.
2. Trong byte 0x3C, chữ số C biểu diễn nhóm bit nào?
3. Có bao nhiêu chữ số hex cần để viết 16 bit?

## Đáp án gợi ý

1. A3.
2. `1100`.
3. Bốn chữ số hex, vì mỗi chữ số thay cho 4 bit.

