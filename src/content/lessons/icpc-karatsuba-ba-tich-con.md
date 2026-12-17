---
title: "Karatsuba – Nhân đa thức bằng ba phép nhân nhỏ hơn"
summary: "Dùng tích của hai tổng để lấy hai hạng chéo cùng lúc."
grades: [12]
topic: "Karatsuba – Nhân đa thức bằng ba phép nhân nhỏ hơn"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","Karatsuba","chia để trị"]
---

## Sau bài này

Dùng tích của hai tổng để lấy hai hạng chéo cùng lúc.

## Ý tưởng và điều kiện áp dụng

Tách A=A₀+x^kA₁, B=B₀+x^kB₁. Tính P=A₀B₀, Q=A₁B₁, R=(A₀+A₁)(B₀+B₁). Phần hệ số ứng với khối giữa là R−P−Q. Ghép AB=P+x^k(R−P−Q)+x^(2k)Q. Chỉ có ba tích nửa kích thước, nên thời gian O(n^(log₂3)) khi cộng trừ O(n). Đệm số 0 để cân kích thước và chuyển sang nhân thường ở đoạn nhỏ.

## Ví dụ có lời giải

A=1+2x, B=3+4x, k=1. P=3,Q=8,R=21. Hạng giữa là 10, tích là 3+10x+8x².

## Luyện tập

1. Nếu hai phần cao A₁ và B₁ đều 0, Q và hạng giữa là gì?
2. Karatsuba cần phép chia modulo không?

## Đáp án

1. Cả hai bằng 0, vì R=P.
2. Không trong công thức này, chỉ cần cộng, trừ và nhân.

Xem [phiếu tra nhanh](/cheatsheet/icpc-karatsuba-ba-tich-con/).
