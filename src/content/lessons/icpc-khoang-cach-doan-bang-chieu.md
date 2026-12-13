---
title: "Tìm điểm gần nhất trên đoạn bằng hình chiếu"
summary: "Kẹp tham số hình chiếu vào [0,1] để chọn đầu mút hoặc điểm bên trong."
grades: [12]
topic: "Tìm điểm gần nhất trên đoạn bằng hình chiếu"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","dot product","projection"]
---

## Sau bài này

Kẹp tham số hình chiếu vào [0,1] để chọn đầu mút hoặc điểm bên trong.

## Ý tưởng và điều kiện áp dụng

Đặt v=B−A, w=P−A. Nếu v khác 0, bình phương khoảng cách từ P tới A+t·v được tối thiểu trên đường thẳng tại t=(w·v)/(v·v). Với đoạn, kẹp t vào [0,1]. Nếu t≤0 chọn A, nếu t≥1 chọn B, còn lại dùng hình chiếu. Khi A=B, khoảng cách là đến điểm duy nhất A.

## Ví dụ có lời giải

A=(0,0),B=(4,0),P=(2,3), t=8/16=1/2. Điểm gần nhất (2,0), khoảng cách 3. Với P=(5,3), t=20/16>1 và chọn B.

## Luyện tập

1. P=(−1,2) trong cùng đoạn cho điểm gần nhất nào?
2. Độ dài từ (5,3) đến đoạn đó bình phương bằng mấy?

## Đáp án

1. A=(0,0), vì t<0.
2. (5−4)²+3²=10.

Xem [phiếu tra nhanh](/cheatsheet/icpc-khoang-cach-doan-bang-chieu/).
