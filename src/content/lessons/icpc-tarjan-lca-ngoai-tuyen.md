---
title: "Tarjan – Xử lý nhiều truy vấn LCA cùng lúc"
summary: "Trả lời khi hai đầu đã xử lý và dùng đại diện DSU để đọc tổ tiên chung."
grades: [12]
topic: "Tarjan – Xử lý nhiều truy vấn LCA cùng lúc"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","offline LCA","union-find"]
---

## Sau bài này

Trả lời khi hai đầu đã xử lý và dùng đại diện DSU để đọc tổ tiên chung.

## Ý tưởng và điều kiện áp dụng

DFS từ gốc. Khi mới vào u, tạo tập chỉ chứa u và đặt ancestor[u]=u. Sau khi xử lý một con v, hợp tập của v với u rồi đặt ancestor[find(u)]=u. Sau khi kết thúc mọi con, tô u đã hoàn thành. Với mỗi câu hỏi (u,x), nếu x đã hoàn thành, trả ancestor[find(x)]. Thành phần DSU đang đại diện cho nhánh x đã gộp lên tổ tiên đang hoạt động gần nhất, chính là LCA. Dùng hợp theo kích thước và nén đường cho O((V+Q)α(V+Q)).

## Ví dụ có lời giải

Gốc 1 có con 2,3. DFS xong 2 thì gộp với 1 và đánh dấu ancestor là 1. Khi xong 3, câu hỏi (3,2) đọc ancestor của 2 và được 1.

## Luyện tập

1. Với câu hỏi (u,u), lần kiểm cuối tại u trả gì?
2. Vì sao phải đặt lại ancestor sau khi hợp?

## Đáp án

1. u, vì u đã tô hoàn thành và ancestor của tập u đang là u.
2. Đại diện DSU có thể là đỉnh của nhánh con, không nhất thiết là u.

Xem [phiếu tra nhanh](/cheatsheet/icpc-tarjan-lca-ngoai-tuyen/).
