---
title: "Tra nhanh – Số nguyên có dấu và bù hai"
summary: "Nhớ miền giá trị, cách mã hóa số âm và dấu hiệu tràn trên số bit cố định."
grades: [9]
topic: "Biểu diễn số nguyên có dấu"
keywords: ["lớp 9","bù hai","số nhị phân","số nguyên có dấu","tràn số"]
lesson: "so-nguyen-co-dau-bu-hai"
---

## Tra nhanh

1. Với n bit có dấu theo bù hai, miền là −2^(n−1) đến 2^(n−1)−1.
2. 8 bit có dấu biểu diễn từ −128 đến 127.
3. Muốn mã hóa −x: viết x đủ bit, đảo mọi bit rồi cộng 1.
4. Phép cộng nhị phân vẫn cộng từng cột và truyền số nhớ.
5. Tràn xảy ra khi kết quả toán học nằm ngoài miền biểu diễn.
6. Số nguyên Python thông thường không bị giới hạn ở đúng 8 hay 16 bit.

## Ví dụ

8 bit: 5 = 00000101; −5 = 11111011 sau đảo bit và cộng 1.

Ôn [bài Biểu diễn số nguyên âm bằng bù hai](/bai-hoc/so-nguyen-co-dau-bu-hai/).

