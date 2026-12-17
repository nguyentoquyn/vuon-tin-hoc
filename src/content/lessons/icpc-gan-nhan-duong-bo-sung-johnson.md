---
title: "Thuật toán Johnson – Đổi trọng số cạnh để dùng Dijkstra"
summary: "Biến cạnh âm thành không âm và khôi phục khoảng cách gốc."
grades: [12]
topic: "Thuật toán Johnson – Đổi trọng số cạnh để dùng Dijkstra"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","Johnson","thế đỉnh"]
---

## Sau bài này

Biến cạnh âm thành không âm và khôi phục khoảng cách gốc.

## Ý tưởng và điều kiện áp dụng

Thêm nguồn phụ có cạnh 0 đến mọi đỉnh, tìm khoảng cách h bằng Bellman–Ford. Nếu có chu trình âm, quy trình chuẩn dừng. Bất đẳng thức h(v)≤h(u)+w(u,v) làm w'=w+h(u)−h(v) không âm. Trên đường a→b, các h ở giữa triệt tiêu, nên cộng cùng h(a)−h(b) cho mọi đường. Sau Dijkstra trên cạnh mới, lấy d=d'−h(a)+h(b) cho các cặp tới được.

## Ví dụ có lời giải

Có a→b=−2, b→c=4, a→c=5. Từ nguồn phụ, h(a)=0, h(b)=−2, h(c)=0. Trọng số mới là 0,2,5. Dijkstra từ a cho d'(a,c)=2. Khoảng cách gốc 2.

## Luyện tập

1. Từ a đến b, d' là 0. Khoảng cách gốc bằng bao nhiêu?
2. Có thể cộng cùng hằng số 2 cho tất cả cạnh để thay quy tắc đổi trọng số không?

## Đáp án

1. 0−0+(−2)=−2.
2. Không. Đường có nhiều cạnh sẽ bị tăng nhiều hơn nên thứ tự các đường có thể đổi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-gan-nhan-duong-bo-sung-johnson/).
