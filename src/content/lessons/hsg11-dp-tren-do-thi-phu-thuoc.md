---
title: "Đường đi dài nhất trên đồ thị có hướng không chu trình (DAG)"
summary: "Tìm đường đi dài nhất trên DAG bằng cách nới lỏng theo thứ tự topo."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'DAG', 'đồ thị có trọng số']
---

## Mục tiêu
Tìm đường đi dài nhất trên DAG bằng cách nới lỏng theo thứ tự topo.

## Bài toán và giả định
Mỗi cạnh có trọng số, đồ thị có hướng không chu trình. dist[v] là tổng trọng số lớn nhất của đường đi từ nguồn s tới v. Trọng số có thể âm vì DAG không có chu trình để lặp cải thiện vô hạn.

## Thiết kế
Khởi tạo dist[s]=0, đỉnh khác là âm vô cực. Duyệt đỉnh theo thứ tự topo; với mỗi cạnh u→v trọng số w, cập nhật dist[v]=max(dist[v],dist[u]+w) nếu dist[u] đạt được.

## Ví dụ từng bước
Các cạnh s→a:3,s→b:2,a→b:1,a→t:4,b→t:5. Theo topo s,a,b,t: dist[a]=3, dist[b]=max(2,4)=4, dist[t]=max(7,9)=9. Đường dài nhất là s-a-b-t.

## Vì sao đúng
Mọi đường tới v kết thúc bằng một cạnh u→v; topo bảo đảm dist[u] đã tối ưu khi xét cạnh. Lấy max qua mọi tiền nhiệm tạo đường dài nhất. DAG là giả thiết then chốt.

## Độ phức tạp và biên
Sắp topo và nới lỏng tất cả cạnh tốn O(V+E) thời gian, O(V+E) bộ nhớ. Không cần Dijkstra; trọng số âm vẫn được phép. Đỉnh không tới được giữ âm vô cực, không cộng trọng số vào sentinel. Nếu có chu trình, đặc biệt chu trình dương, bài toán có thể không có đường dài nhất hữu hạn.

## Bài tập
1. Với s→x trọng số 2, s→y trọng số 5, x→y trọng số 4, y→t trọng số 1, x→t trọng số 3, độ dài lớn nhất s tới t là bao nhiêu?
2. Một đỉnh không có đường từ s tới. Giá trị dist của nó nên là bao nhiêu?

## Lời giải có giải thích
1. Đường s-x-y-t dài 2+4+1=7; s-y-t dài 6, s-x-t dài 5. Đáp án 7.
2. Giữ âm vô cực và không nới lỏng cạnh đi ra từ nó; không coi khoảng cách không tới được là 0.

Xem [cheatsheet](/cheatsheet/hsg11-dp-tren-do-thi-phu-thuoc/).
