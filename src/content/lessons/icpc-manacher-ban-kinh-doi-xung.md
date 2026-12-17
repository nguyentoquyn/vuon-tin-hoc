---
title: "Manacher – Tìm các chuỗi đối xứng quanh mỗi tâm"
summary: "Sao chép thông tin quanh tâm đối xứng và chỉ mở rộng phần chưa biết."
grades: [12]
topic: "Manacher – Tìm các chuỗi đối xứng quanh mỗi tâm"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","Manacher","palindrome"]
---

## Sau bài này

Sao chép thông tin quanh tâm đối xứng và chỉ mở rộng phần chưa biết.

## Ý tưởng và điều kiện áp dụng

Với tâm lẻ i, bán kính r gồm ký tự trung tâm và biểu diễn đoạn [i−r+1,i+r−1]. Giữ palindrome có mép phải xa nhất. Với tâm mới nằm bên trong, lấy bán kính tâm gương nhưng cắt ở mép phải, rồi kiểm tiếp các cặp chưa biết. Tâm chẵn nằm giữa hai ký tự và thường dùng mảng riêng. Tổng số lượt mở rộng mới O(n).

## Ví dụ có lời giải

abacaba có tâm i=3 tại c và bán kính lẻ 4, cho đoạn [0,6]. Tâm i=1 tại b có bán kính 2 vì aba. Tâm i=2 tại a chỉ có bán kính 1 do b và c khác.

## Luyện tập

1. Chuỗi abba có palindrome dài nhất tâm lẻ hay chẵn?
2. Khi bán kính gương vượt mép phải đã biết, có thể lấy nguyên không?

## Đáp án

1. Chẵn. Tâm nằm giữa hai chữ b, độ dài là 4.
2. Không. Cắt ở mép rồi so tiếp ký tự thật.

Xem [phiếu tra nhanh](/cheatsheet/icpc-manacher-ban-kinh-doi-xung/).
