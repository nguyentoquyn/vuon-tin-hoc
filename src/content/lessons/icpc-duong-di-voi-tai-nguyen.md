---
title: "Dijkstra – Tìm đường đi có chi phí thấp nhất khi dùng phiếu giảm giá"
summary: "Nhân đôi mỗi đỉnh để biểu diễn còn phiếu và đã dùng phiếu."
grades: [12]
topic: "Dijkstra – Tìm đường đi có chi phí thấp nhất khi dùng phiếu giảm giá"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","đồ thị trạng thái","Dijkstra"]
---

## Sau bài này

Nhân đôi mỗi đỉnh để biểu diễn còn phiếu và đã dùng phiếu.

## Ý tưởng và điều kiện áp dụng

Dùng trạng thái (u,0) khi chưa dùng phiếu và (u,1) sau khi dùng. Mỗi cạnh giá w có chuyển tiếp nguyên giá trên cả hai lớp; từ lớp 0 có thêm cạnh sang lớp 1 với giá ⌊w/2⌋. Nếu mọi w không âm, chạy Dijkstra trên 2V trạng thái và O(E) cạnh. Với heap nhị phân dùng các bản ghi lặp, cận là O((V+E) log(V+E+1)). Nếu phải dùng phiếu đúng một lần, chỉ nhận (t,1).

## Ví dụ có lời giải

Có s→a giá 6, a→t giá 6 và s→t giá 11. Qua a dùng phiếu được 3+6=9. Cạnh trực tiếp dùng phiếu còn 5, nên chọn trực tiếp.

## Luyện tập

1. Nếu s=t và đề cho không dùng phiếu, đáp án nhỏ nhất là gì?
2. Có thể bật phiếu trong trạng thái (u,1) không?

## Đáp án

1. 0, bằng trạng thái đầu (s,0).
2. Không, vì trạng thái này biểu thị phiếu đã được dùng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-duong-di-voi-tai-nguyen/).
