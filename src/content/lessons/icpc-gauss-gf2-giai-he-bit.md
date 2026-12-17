---
title: "Khử Gauss bằng XOR trên hệ phương trình nhị phân"
summary: "Dùng khử Gauss trên GF(2) để tìm nghiệm và số biến tự do."
grades: [12]
topic: "Khử Gauss bằng XOR trên hệ phương trình nhị phân"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","Gaussian elimination","GF(2)"]
---

## Sau bài này

Dùng khử Gauss trên GF(2) để tìm nghiệm và số biến tự do.

## Ý tưởng và điều kiện áp dụng

Hệ số và vế phải chỉ là 0 hoặc 1. Tại mỗi cột, tìm hàng còn lại có bit 1, đổi làm hàng trụ và XOR vào những hàng có bit 1 ở cùng cột để loại. Hàng vế trái 0 và vế phải 1 báo vô nghiệm. Nếu nhất quán với n biến và hạng r, có 2^(n−r) nghiệm vì mỗi biến tự do chọn 0 hoặc 1. Có thể đóng gói nhiều hệ số vào từ bit để tăng tốc XOR.

## Ví dụ có lời giải

Hệ x+y=1 và y+z=0 có hai trụ. Chọn z=0 thì y=0,x=1. Chọn z=1 thì y=1,x=0. Có hai nghiệm.

## Luyện tập

1. Nếu thêm x+z=0 vào hệ này thì có nghiệm không?
2. XOR hàng có cần chia cho hệ số trụ không?

## Đáp án

1. Không. Hai phương trình đầu suy ra x+z=1, mâu thuẫn với phương trình thêm.
2. Không. Trụ khác 0 trên GF(2) luôn là 1.

Xem [phiếu tra nhanh](/cheatsheet/icpc-gauss-gf2-giai-he-bit/).
