---
title: "Tìm tổ tiên chung gần nhất (LCA) bằng Euler tour và RMQ"
summary: "Tìm độ sâu nhỏ nhất giữa hai lần xuất hiện đầu tiên trong hành trình DFS."
grades: [12]
topic: "Tìm tổ tiên chung gần nhất (LCA) bằng Euler tour và RMQ"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","Euler tour","RMQ","LCA"]
---

## Sau bài này

Tìm độ sâu nhỏ nhất giữa hai lần xuất hiện đầu tiên trong hành trình DFS.

## Ý tưởng và điều kiện áp dụng

Ghi u khi vào và sau mỗi lần trở về từ một con. Hành trình dài 2V−1. Ghi lần xuất hiện đầu tiên first[u]. Giữa first[u] và first[v], hành trình phải gặp tổ tiên chung gần nhất và không lên cao hơn nó. Do đó RMQ trên độ sâu trả về một vị trí có chính LCA. Bảng thưa cho O(V log V) tiền xử lý, O(1) mỗi hỏi, vì min trên hai đoạn có thể chồng lấn.

## Ví dụ có lời giải

Gốc a có con b,c và b có con d. Hành trình a,b,d,b,a,c,a có độ sâu 0,1,2,1,0,1,0. Khoảng từ d đến c chứa a ở độ sâu 0, nên LCA(d,c)=a.

## Luyện tập

1. Với cùng cây, LCA(d,b) là gì?
2. Chỉ ghi mỗi đỉnh khi vào có đủ cho công thức này không?

## Đáp án

1. b, độ sâu 1 là nhỏ nhất giữa lần đầu b và d.
2. Không. Việc ghi lúc trở về lưu các tổ tiên mà hành trình đi ngang.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-lca-rmq-euler/).
