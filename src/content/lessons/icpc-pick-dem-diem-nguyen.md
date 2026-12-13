---
title: "Đếm điểm nguyên trong đa giác bằng định lý Pick"
summary: "Kết hợp diện tích với số bước nguyên trên biên để tìm điểm nội thất."
grades: [12]
topic: "Đếm điểm nguyên trong đa giác bằng định lý Pick"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","Pick theorem","lattice polygon"]
---

## Sau bài này

Kết hợp diện tích với số bước nguyên trên biên để tìm điểm nội thất.

## Ý tưởng và điều kiện áp dụng

Với đa giác đơn có tọa độ nguyên và không có lỗ, A=I+B/2−1. Trên một cạnh có độ dời dx,dy, số khoảng giữa các điểm nguyên kề nhau là gcd(|dx|,|dy|). Cộng các gcd của mọi cạnh cho B, vì mỗi đỉnh được tính đúng một lần nếu quy ước bỏ đầu cuối theo vòng. Lấy A gấp đôi từ dây giày rồi tính I=(2A−B+2)/2.

## Ví dụ có lời giải

Hình chữ nhật 3×2 có A=6 và B=3+2+3+2=10. I=(12−10+2)/2=2, đúng là (1,1) và (2,1).

## Luyện tập

1. Tam giác (0,0),(2,0),(0,2) có I bằng bao nhiêu?
2. Vì sao không cộng gcd+1 cho từng cạnh?

## Đáp án

1. B=2+2+2=6 và A=2, nên I=(4−6+2)/2=0.
2. Khi cộng cả hai đầu mỗi cạnh, đỉnh chung của hai cạnh bị đếm đôi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-pick-dem-diem-nguyen/).
