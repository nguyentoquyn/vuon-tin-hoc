---
title: "Segment Tree Beats – Giới hạn giá trị lớn nhất trên đoạn"
summary: "Dùng giá trị lớn thứ hai để biết khi nào thao tác chmin chỉ đụng nhóm cực đại."
grades: [12]
topic: "Segment Tree Beats – Giới hạn giá trị lớn nhất trên đoạn"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","Segment Tree Beats","chmin"]
---

## Sau bài này

Dùng giá trị lớn thứ hai để biết khi nào thao tác chmin chỉ đụng nhóm cực đại.

## Ý tưởng và điều kiện áp dụng

Mỗi nút giữ tổng S, cực đại M, số lần đạt M và cực đại phân biệt thứ hai M2, dùng −∞ nếu thiếu. Chmin(x) không đổi gì nếu x≥M. Khi M2<x<M và đoạn phủ trọn, chỉ các phần tử bằng M đổi thành x, nên trừ (M−x)·count khỏi tổng. Nếu x≤M2, đi sâu vì ít nhất hai lớp giá trị cần xem. Khi đẩy xuống, con có max lớn hơn giới hạn cha phải nhận chmin tương ứng. Phân tích theo chuỗi thao tác, vì một lần riêng lẻ có thể đi sâu nhiều nút.

## Ví dụ có lời giải

Đoạn [9,9,4,2] có M=9, M2=4, count=2, tổng 24. Chmin(6) cho tổng 18. Chmin(4) cần đi sâu hoặc hợp nhất thống kê chính xác vì cực đại mới bằng mức cũ thứ hai.

## Luyện tập

1. Chmin(10) cho đoạn ban đầu làm gì?
2. Nếu đoạn mọi phần tử bằng 9 thì chmin(3) có thể xử lý tại nút không?

## Đáp án

1. Không làm gì vì 10≥9.
2. Có. M2=−∞ và toàn đoạn thuộc nhóm cực đại.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-doan-chan-max-beats/).
