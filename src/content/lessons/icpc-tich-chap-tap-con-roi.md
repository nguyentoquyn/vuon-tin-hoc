---
title: "Subset Convolution – Tích chập trên các tập con"
summary: "Gắn thêm số bit để lọc các cặp chồng nhau trong phép gộp."
grades: [12]
topic: "Subset Convolution – Tích chập trên các tập con"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","subset convolution","ranked zeta transform"]
---

## Sau bài này

Gắn thêm số bit để lọc các cặp chồng nhau trong phép gộp.

## Ý tưởng và điều kiện áp dụng

Mục tiêu H[S]=Σ_{A⊆S} F[A]G[S trừ A]. Tách F,G theo số bit k và dùng zeta để gộp theo tập con ở từng lớp. Tại mỗi S, nhân các lớp cho tổng hạng k, rồi đảo Möbius theo quan hệ tập con để chỉ giữ cặp có hợp đúng S. Đọc lớp k=|S| sẽ ép hai tập rời, vì số phần tử hai tập cộng lại bằng kích thước hợp. Chi phí O(B²·2^B).

## Ví dụ có lời giải

Với S={a,b}, hệ số cần lấy là F[∅]G[ab]+F[a]G[b]+F[b]G[a]+F[ab]G[∅]. Cặp F[a]G[a] có tổng hạng 2 nhưng hợp chỉ {a}, nên bị loại khi đảo.

## Luyện tập

1. F chỉ có F[a]=1 và G chỉ có G[b]=2. H[ab] là gì?
2. Nếu G chỉ có G[a]=2 thì H[a] và H[ab] bằng mấy?

## Đáp án

1. 2, vì hai tập con rời nhau và hợp là ab.
2. Cả hai bằng 0. Hai tập đều có a nên không có cặp rời.

Xem [phiếu tra nhanh](/cheatsheet/icpc-tich-chap-tap-con-roi/).
