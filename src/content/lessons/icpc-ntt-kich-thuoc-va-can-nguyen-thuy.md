---
title: "Chọn môđun và độ dài cho NTT"
summary: "Tìm căn đơn vị đúng bậc để nhân đa thức bằng biến đổi số học nguyên."
grades: [12]
topic: "Chọn môđun và độ dài cho NTT"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","NTT","primitive root"]
---

## Sau bài này

Tìm căn đơn vị đúng bậc để nhân đa thức bằng biến đổi số học nguyên.

## Ý tưởng và điều kiện áp dụng

Với độ dài L lũy thừa hai và p nguyên tố, cần L chia p−1. Từ g nguyên thủy modulo p, đặt ω=g^((p−1)/L) để ω có bậc L. Dùng ω cho biến đổi thuận và ω⁻¹ cho biến đổi nghịch, cuối cùng nhân L⁻¹. Để tích tuyến tính của dãy dài n,m, đệm L≥n+m−1, nếu không hệ số bậc cao quay vòng vào bậc thấp. Thuật toán NTT tốn O(L log L).

## Ví dụ có lời giải

p=17, g=3, L=4. ω=3⁴ mod 17=13. ω²≡16 và ω⁴≡1, nên bậc là 4. Hai dãy dài 2 có tích dài 3, chọn L=4 đủ.

## Luyện tập

1. Với p=17, có dùng NTT radix 2 độ dài 32 không?
2. Quên nhân L⁻¹ ở biến đổi nghịch gây gì?

## Đáp án

1. Không vì 32 không chia 16.
2. Kết quả bị nhân thêm L modulo p.

Xem [phiếu tra nhanh](/cheatsheet/icpc-ntt-kich-thuoc-va-can-nguyen-thuy/).
