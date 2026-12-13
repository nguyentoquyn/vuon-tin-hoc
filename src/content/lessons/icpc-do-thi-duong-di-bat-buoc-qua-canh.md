---
title: "Nhận diện cạnh có thể nằm trên đường ngắn nhất"
summary: "Ghép khoảng cách từ nguồn và khoảng cách đến đích qua từng cạnh."
grades: [12]
topic: "Nhận diện cạnh có thể nằm trên đường ngắn nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","shortest path DAG","kiểm tra cạnh"]
---

## Sau bài này

Ghép khoảng cách từ nguồn và khoảng cách đến đích qua từng cạnh.

## Ý tưởng và điều kiện áp dụng

Với trọng số dương, tính d_s bằng Dijkstra từ s và d_t bằng Dijkstra từ t trên đồ thị đảo. Cạnh u→v giá w thuộc ít nhất một đường ngắn nhất s→t khi cả hai đoạn tới được và d_s[u]+w+d_t[v]=d_s[t]. Điều kiện đủ vì ghép ba phần cho một lượt đi tối ưu, mà chu trình dương không thể thuộc lượt đi tối ưu. Trong tập cạnh đạt, d_s tăng nghiêm ngặt, nên nó tạo DAG có thể dùng để đếm đường.

## Ví dụ có lời giải

s→a=1, a→t=2, s→b=1, b→t=2 và a→b=1. Có hai đường ngắn nhất dài 3. Với cạnh a→b, tổng d_s[a]+1+d_t[b]=4 nên loại.

## Luyện tập

1. Cạnh a→t ở ví dụ thỏa điều kiện không?
2. Nếu cho cạnh giá 0 thì tập cạnh đạt còn chắc chắn là DAG không?

## Đáp án

1. Có, vì 1+2+0=3.
2. Không. Chu trình giá 0 có thể thuộc tập cạnh đạt.

Xem [phiếu tra nhanh](/cheatsheet/icpc-do-thi-duong-di-bat-buoc-qua-canh/).
