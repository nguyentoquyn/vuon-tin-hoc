---
title: "Đọc dung lượng dữ liệu bằng byte"
summary: "Phân biệt bit, byte và các bội số để ước lượng chỗ lưu trữ của tệp số."
grades: [6]
topic: "Dữ liệu số và lưu trữ"
keywords: ["lớp 6", "bit", "byte", "dung lượng", "lưu trữ dữ liệu"]
---

## Sau bài này

- Phân biệt bit với byte và đọc được kí hiệu `b` với `B`.
- Đổi một số đơn vị dung lượng quen thuộc theo quy ước đã cho.
- Ước lượng tổng chỗ cần để lưu một nhóm tệp.

## Bit là một phần nhỏ, byte gom thành nhóm

Máy tính biểu diễn thông tin bằng các bit có giá trị `0` hoặc `1`. **Một byte (B) gồm 8 bit (b)**. Vì vậy chữ `B` viết hoa và `b` viết thường chỉ hai đơn vị khác nhau: `MB` là megabyte, còn `Mb` là megabit.

Khi đo kích thước tệp, thường gặp byte và các bội số của byte. Có hai quy ước gần giống nhau:

| Đơn vị | Quy đổi theo hệ thập phân | Quy đổi theo hệ nhị phân |
| --- | ---: | ---: |
| kilobyte | `1 kB = 1.000 B` | `1 KiB = 1.024 B` |
| megabyte | `1 MB = 1.000 kB` | `1 MiB = 1.024 KiB` |
| gigabyte | `1 GB = 1.000 MB` | `1 GiB = 1.024 MiB` |

Hãy đọc kí hiệu ghi trên thiết bị hoặc phần mềm. Một số nơi hiển thị gần đúng hoặc dùng nhãn KB/MB theo quy ước riêng; con số có thể chênh nhẹ dù tệp không thay đổi.

## Ước lượng dung lượng

Một thư mục có 5 ảnh, mỗi ảnh khoảng `3 MB`. Tổng dung lượng gần đúng là `5 × 3 = 15 MB`. Nếu giới hạn là `20 MB`, nhóm ảnh dùng khoảng 15 MB và còn khoảng 5 MB cho tệp khác.

Với số lớn, trước hết đổi về cùng một đơn vị. Chẳng hạn `2 MB + 500 kB` theo quy ước thập phân bằng `2.000 kB + 500 kB = 2.500 kB`, tức khoảng `2,5 MB`.

Khi xem tốc độ truyền dữ liệu, kí hiệu thường có thêm `/s`, ví dụ `Mb/s`. Vì 1 byte bằng 8 bit, đơn vị megabit và megabyte không thể so trực tiếp nếu chưa đổi đơn vị. Tốc độ thực tế còn phụ thuộc kết nối và cách truyền, nên phép tính chỉ cho ước lượng.

## Thực hành: chọn gói lưu trữ

Một dự án có 4 ảnh, mỗi ảnh khoảng `2 MB`, và một đoạn âm thanh `6 MB`.

1. Ước lượng tổng dung lượng dự án.
2. Dự án có vừa trong giới hạn `20 MB` không? Còn khoảng bao nhiêu?
3. Nếu một tài liệu ghi `24 Mb`, đó có phải là `24 MB` không? Hãy giải thích.

### Đáp án gợi ý

1. `4 × 2 + 6 = 14 MB`.
2. Có; còn khoảng `20 - 14 = 6 MB`.
3. Không. `Mb` là megabit, `MB` là megabyte; 8 bit mới bằng 1 byte.

## Tự kiểm tra

1. Một byte có bao nhiêu bit?
2. Theo quy ước thập phân, `3 MB` bằng bao nhiêu kB?
3. Vì sao nên đổi các dung lượng về cùng đơn vị trước khi cộng?

### Đáp án gợi ý

1. 8 bit.
2. `3.000 kB`.
3. Để các số biểu diễn cùng một lượng đơn vị, tránh cộng nhầm MB với kB.
