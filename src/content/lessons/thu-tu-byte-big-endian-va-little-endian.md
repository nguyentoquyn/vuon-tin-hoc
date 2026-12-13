---
title: "Đọc số nhiều byte theo thứ tự byte"
summary: "Giải mã cùng một chuỗi byte theo quy ước big-endian hoặc little-endian."
grades: [11]
topic: "Tệp nhị phân và thứ tự byte"
keywords: ["lớp 11", "endianness", "byte", "tệp nhị phân", "big-endian"]
---

## Mục tiêu

1. Nêu thứ tự byte có trọng số cao nhất được lưu trước hay sau.
2. Giải mã một số 32 bit từ bốn byte theo quy ước đã biết.
3. Giải thích vì sao hai hệ thống cần thống nhất quy ước.

## Kiến thức

Một số lớn hơn 255 cần nhiều byte. Big-endian lưu byte có trọng số cao trước; little-endian lưu byte có trọng số thấp trước. Với số 0x12345678, thứ tự byte big-endian là 12 34 56 78, còn little-endian là 78 56 34 12. Các byte không thay đổi giá trị; chỉ thứ tự lưu khác nhau. Định dạng tệp và giao thức phải chỉ rõ quy ước để bên đọc không diễn giải nhầm.

## Ví dụ

Bốn byte 01 02 03 04 đọc theo big-endian thành 0x01020304. Nếu cũng đọc thứ tự đó bằng little-endian, giá trị là 0x04030201. Khi xem hex dump, đừng đổi thứ tự nếu chưa biết định dạng.

## Luyện tập

1. Byte 10 00 00 00 theo little-endian tương ứng số thập phân nào?
2. Vì sao tệp nhị phân cần ghi rõ thứ tự byte?

### Đáp án gợi ý

1. 16, vì 0x00000010 có giá trị thập phân 16.
2. Nếu không thống nhất, cùng byte có thể bị diễn giải thành các giá trị khác nhau.

Xem [cheatsheet của bài](/cheatsheet/thu-tu-byte-big-endian-va-little-endian/).

