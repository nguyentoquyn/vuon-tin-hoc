---
title: "Sàng phân đoạn – Tìm số nguyên tố trong đoạn có giá trị lớn"
summary: "Dùng các nguyên tố tới căn R để đánh dấu bội trong một đoạn hẹp."
grades: [12]
topic: "Sàng phân đoạn – Tìm số nguyên tố trong đoạn có giá trị lớn"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","segmented sieve","số nguyên tố"]
---

## Sau bài này

Dùng các nguyên tố tới căn R để đánh dấu bội trong một đoạn hẹp.

## Ý tưởng và điều kiện áp dụng

Với 0≤L≤R, sàng nguyên tố tới ⌊√R⌋. Cho mỗi p, đánh dấu tại các bội bắt đầu ở max(p²,⌈L/p⌉p). Cận p² tránh đánh dấu chính p và không lặp công việc cần thiết cho bội nhỏ từng có ước nhỏ hơn. Mảng đánh dấu dùng chỉ số x−L, nên bộ nhớ phần đoạn O(R−L+1). Loại 0 và 1 nếu có.

## Ví dụ có lời giải

Sàng [14,20] qua p=2,3. p=2 loại 14,16,18,20. p=3 loại 15,18. Còn 17 và 19.

## Luyện tập

1. Sàng [2,5] qua p=2 thì bắt đầu đánh dấu tại đâu?
2. Vì sao chỉ cần p tới căn R?

## Đáp án

1. 4, vì max(4,2)=4. Số 2 là nguyên tố.
2. Mọi hợp số không vượt R có một ước nguyên tố không vượt căn R.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sang-phan-doan-khoang-lon/).
