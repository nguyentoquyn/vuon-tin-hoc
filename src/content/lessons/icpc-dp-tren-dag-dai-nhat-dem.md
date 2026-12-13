---
title: "Đếm số đường dài nhất trên DAG"
summary: "Lưu cùng lúc độ dài tốt nhất và số cách đạt nó."
grades: [12]
topic: "Đếm số đường dài nhất trên DAG"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","DAG DP","đếm nghiệm tối ưu"]
---

## Sau bài này

Lưu cùng lúc độ dài tốt nhất và số cách đạt nó.

## Ý tưởng và điều kiện áp dụng

Sắp tô pô. Đặt dist[s]=0,count[s]=1, các đỉnh khác dist=−∞ và count=0. Qua cạnh u→v, nếu ứng viên dist[u]+w lớn hơn dist[v], thay cả dist và count bằng số cách của u. Nếu bằng, cộng count[u]. Mỗi đường tới v có một cạnh cuối duy nhất, nên phép cộng không đếm trùng khi đường phân biệt theo chuỗi cạnh. Thời gian O(V+E) sau khi có đồ thị.

## Ví dụ có lời giải

Có s→a và s→b giá 1, a→t và b→t giá 2. Hai ứng viên tới t cùng dài 3, nên dist[t]=3 và count[t]=2.

## Luyện tập

1. Thêm cạnh trực tiếp s→t giá 5 thì kết quả là gì?
2. Nếu u không tới được, có nên tính dist[u]+w bằng một hằng số giả không?

## Đáp án

1. Độ dài 5 và số cách 1, vì ứng viên mới tốt hơn mọi đường qua a,b.
2. Không. Bỏ qua u để tránh biến giá trị đánh dấu thành đường hợp lệ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-tren-dag-dai-nhat-dem/).
