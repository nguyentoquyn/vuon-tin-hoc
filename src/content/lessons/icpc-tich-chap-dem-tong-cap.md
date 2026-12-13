---
title: "Đếm cặp theo tổng bằng tích chập"
summary: "Chuyển tần suất các giá trị thành đa thức để lấy số cách theo từng tổng."
grades: [12]
topic: "Đếm cặp theo tổng bằng tích chập"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","convolution","đa thức"]
---

## Sau bài này

Chuyển tần suất các giá trị thành đa thức để lấy số cách theo từng tổng.

## Ý tưởng và điều kiện áp dụng

Với hai dãy riêng không âm, đặt A[i] và B[j] là tần suất hai giá trị tương ứng. Hệ số C[s] của tích A(x)B(x) bằng ΣA[i]B[s−i], tức số cặp lấy một vị trí mỗi dãy có tổng s. Nếu dùng chung một dãy và đếm cặp i<j, trừ số cặp tự ghép ở tổng chẵn rồi chia 2. Nhân ngây thơ O(UV) theo độ dài miền, hoặc áp dụng FFT/NTT khi phù hợp.

## Ví dụ có lời giải

A có các giá trị 0,1,1 và B có 1,2. Hai đa thức là 1+2x và x+x². Tích x+3x²+2x³, tức tổng 1 có một cặp, tổng 2 có ba cặp.

## Luyện tập

1. Dãy chung [1,1,2] có bao nhiêu cặp i<j tổng 2?
2. Nếu tất cả giá trị được tăng d đơn vị thì tổng cặp chuyển thế nào?

## Đáp án

1. Một. Tích tần suất cho hệ số 4, trừ hai tự ghép rồi chia 2.
2. Tăng 2d khi cả hai dãy đều được dịch d.

Xem [phiếu tra nhanh](/cheatsheet/icpc-tich-chap-dem-tong-cap/).
