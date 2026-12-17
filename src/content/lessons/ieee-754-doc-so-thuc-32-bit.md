---
title: "Biểu diễn số thực 32 bit theo IEEE 754"
summary: "Tách dấu, số mũ và phần phân số để giải mã giá trị và các mẫu bit đặc biệt."
grades: [12]
topic: "Biểu diễn thông tin: số chấm động"
keywords: ["lớp 12","IEEE 754","binary32","số mũ lệch","phân số","NaN"]
---

## Mục tiêu

- Tách trường dấu, số mũ và phân số trong binary32.
- Tính giá trị của một số chuẩn hóa từ các trường bit.
- Nhận biết số dưới chuẩn, số không, vô cực và NaN.

## Đọc ba trường theo điều kiện

Binary32 có 1 bit dấu `s`, 8 bit số mũ `e` và 23 bit phân số. Viết `f` là giá trị phân số của 23 bit sau dấu chấm nhị phân. Ví dụ bit đầu bằng 1 và mọi bit sau bằng 0 cho `f = 1/2`.

| Trường số mũ | Phân số | Giá trị |
| --- | --- | --- |
| 1 đến 254 | Bất kỳ | `(-1)^s × (1 + f) × 2^(e - 127)` |
| 0 | Khác 0 | `(-1)^s × f × 2^(-126)`, số dưới chuẩn |
| 0 | Bằng 0 | Số không có dấu |
| 255 | Bằng 0 | Vô cực theo dấu |
| 255 | Khác 0 | NaN |

Số chuẩn hóa dùng 1 ẩn trước dấu chấm nhị phân. Số dưới chuẩn dùng 0 ở vị trí đó. [Oracle Numerical Computation Guide về định dạng IEEE](https://docs.oracle.com/cd/E77782_01/html/E77791/z4000ac019878.html)

## Ví dụ đọc mẫu C1200000

`0xC1200000` tách thành `1 | 10000010 | 01000000000000000000000`. Dấu âm, `e = 130` và `f = 1/4`. Giá trị là `-1,25 × 2³ = -10`.

## Thực hành

1. Tính giá trị của `0 | 01111110 | 10000000000000000000000`.
2. `0x7F800000` có dấu 0, số mũ toàn bit 1 và phần phân số bằng 0. Đó là mẫu gì?
3. Số dưới chuẩn dương nhỏ nhất có đúng bit phân số thấp nhất bằng 1. Tính giá trị theo lũy thừa của 2.

### Đáp án gợi ý

1. `e = 126` và `f = 1/2`. Giá trị `1,5 × 2^(-1) = 0,75`.
2. Dương vô cực.
3. Phân số là `2^(-23)`. Nhân với `2^(-126)` được `2^(-149)`.

Xem [cheatsheet của bài](/cheatsheet/ieee-754-doc-so-thuc-32-bit/).
