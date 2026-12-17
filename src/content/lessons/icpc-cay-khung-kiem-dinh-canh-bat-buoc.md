---
title: "Phân loại cạnh trong cây khung nhỏ nhất (MST)"
summary: "Nén các thành phần theo trọng số nhỏ hơn rồi tìm cầu trong từng lô trọng số bằng nhau."
grades: [12]
topic: "Phân loại cạnh trong cây khung nhỏ nhất (MST)"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","cạnh bắt buộc","Kruskal theo lô"]
---

## Sau bài này

Nén các thành phần theo trọng số nhỏ hơn rồi tìm cầu trong từng lô trọng số bằng nhau.

## Ý tưởng và điều kiện áp dụng

Trước khi xét lô cạnh trọng số w, co các thành phần đã nối qua cạnh nhỏ hơn. Cạnh nằm trong cùng thành phần bị loại khỏi mọi MST. Các cạnh w còn lại tạo đa đồ thị trên các siêu đỉnh. Cầu trong đồ thị lô có mặt ở mọi MST; cạnh còn lại xuất hiện trong một số MST nhưng có thể thay bằng cạnh khác cùng trọng số. Xét cầu theo mã cạnh để xử lý cạnh song song. Chỉ hợp DSU sau khi phân loại cả lô.

## Ví dụ có lời giải

Có cạnh a–b nặng 1 và b–c, a–c cùng nặng 2. Lô 1 bắt buộc lấy a–b. Lô 2 có hai cạnh song song giữa siêu đỉnh {a,b} và c, nên mỗi cạnh w=2 đều tùy chọn.

## Luyện tập

1. Một tam giác có ba trọng số 1,2,3. Cạnh nặng 3 thuộc nhóm nào?
2. Tại sao không hợp từng cạnh ngay khi thấy nó?

## Đáp án

1. Nằm trong cùng thành phần sau hai cạnh nhỏ hơn, nên không có mặt trong MST nào.
2. Cạnh bằng trọng số sau đó có thể bị ghi nhầm là vô dụng dù dùng thay cạnh trước được.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-khung-kiem-dinh-canh-bat-buoc/).
