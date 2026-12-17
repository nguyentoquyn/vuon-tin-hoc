---
title: "Đếm thành phần nguồn và đích sau khi co đồ thị"
summary: "Co các thành phần liên thông mạnh để tìm số cạnh tối thiểu cần thêm cho liên thông mạnh."
grades: [12]
topic: "Đếm thành phần nguồn và đích sau khi co đồ thị"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","SCC","condensation"]
---

## Sau bài này

Co các thành phần liên thông mạnh để tìm số cạnh tối thiểu cần thêm cho liên thông mạnh.

## Ý tưởng và điều kiện áp dụng

Co mỗi SCC thành một đỉnh của DAG. Với nhiều hơn một SCC, nếu DAG có A nguồn và B đích, cần ít nhất max(A,B) cạnh mới: mỗi nguồn cần cạnh vào, mỗi đích cần cạnh ra. Định lý tăng cường liên thông mạnh cho DAG cho phép đạt cận đó bằng cách ghép nguồn và đích dựa trên quan hệ tới được. Bài này chỉ yêu cầu đếm, nên không tự ghép hai danh sách tùy thứ tự. Tìm SCC và đánh dấu bậc 0 chạy O(V+E).

## Ví dụ có lời giải

DAG thành phần có A→B, C→B và B→D. Nguồn là A,C và đích là D. Thêm D→A, D→C làm mọi thành phần đi tới nhau. Cần đúng 2 cạnh.

## Luyện tập

1. Nếu DAG co chỉ có hai thành phần không có cạnh, cần thêm mấy cung?
2. Nếu đồ thị gốc đã là một SCC thì dùng max(1,1) không?

## Đáp án

1. 2, một cung theo mỗi chiều. Mỗi thành phần vừa là nguồn vừa là đích.
2. Không. Trả về 0 vì nó đã liên thông mạnh.

Xem [phiếu tra nhanh](/cheatsheet/icpc-rut-gon-scc-dem-doi-thanh-phan/).
