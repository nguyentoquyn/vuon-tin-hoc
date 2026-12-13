---
title: "Biểu diễn số nguyên âm bằng bù hai"
summary: "Đọc số nguyên có dấu trên một số bit cố định và nhận biết khi phép cộng vượt miền biểu diễn."
grades: [9]
topic: "Biểu diễn số nguyên có dấu"
keywords: ["lớp 9","bù hai","số nhị phân","số nguyên có dấu","tràn số"]
---

## Mục tiêu

- Nêu miền giá trị của số nguyên có dấu dùng n bit theo bù hai.
- Tạo biểu diễn bù hai của một số âm nhỏ.
- Nhận ra tràn số có dấu và phân biệt nó với số nguyên Python.

## Giải thích

Máy tính thường biểu diễn số nguyên có dấu bằng một số bit cố định. Với n bit theo **bù hai**, miền giá trị là từ −2^(n−1) đến 2^(n−1)−1. Chẳng hạn 8 bit biểu diễn từ −128 đến 127. Bit ngoài cùng bên trái thường được gọi là bit dấu, nhưng không thể chỉ đổi bit đó để tạo số âm.

Để tạo −x, trước hết viết x bằng đủ n bit, đảo 0 thành 1 và 1 thành 0, rồi cộng 1. Cộng hai mẫu bit theo quy tắc nhị phân. Nếu kết quả toán học nằm ngoài miền, các bit bị giới hạn không thể thể hiện đúng kết quả: đó là **tràn số**.

## Ví dụ

Với 8 bit, 5 = 00000101. Đảo bit được 11111010; cộng 1 thành 11111011, tức −5.

Cộng 7 + (−5):

~~~text
  00000111
+ 11111011
-----------
1 00000010
~~~

Giữ 8 bit thấp cho kết quả 00000010 = 2; bit nhớ ngoài cùng bị bỏ theo phép cộng có độ rộng cố định. Python dùng số nguyên có độ rộng tùy theo nhu cầu, nên phép tính Python thông thường không tự tràn theo quy tắc 8 bit.

## Luyện tập

1. Viết −12 bằng bù hai 8 bit.
2. Miền giá trị của số có dấu 6 bit là gì?
3. Với 8 bit, kết quả 100 + 50 có biểu diễn được chính xác không?

## Đáp án gợi ý

1. 12 = 00001100; đảo thành 11110011, cộng 1 được 11110100.
2. Từ −32 đến 31.
3. Không. Tổng là 150, lớn hơn 127; kết quả 8 bit có dấu bị tràn.

