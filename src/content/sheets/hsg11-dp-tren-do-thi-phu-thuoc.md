---
title: "Tra nhanh – Đường đi dài nhất trên đồ thị có hướng không chu trình (DAG)"
summary: "Tra nhanh: Tìm đường đi dài nhất trên DAG bằng cách nới lỏng theo thứ tự topo."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'DAG', 'đồ thị có trọng số']
lesson: "hsg11-dp-tren-do-thi-phu-thuoc"
---

## Tra nhanh
- Mô hình: Mỗi cạnh có trọng số, đồ thị có hướng không chu trình. dist[v] là tổng trọng số lớn nhất của đường đi từ nguồn s tới v. Trọng số có thể âm vì DAG không có chu trình để lặp cải thiện vô hạn.
- Quy tắc: Khởi tạo dist[s]=0, đỉnh khác là âm vô cực. Duyệt đỉnh theo thứ tự topo; với mỗi cạnh u→v trọng số w, cập nhật dist[v]=max(dist[v],dist[u]+w) nếu dist[u] đạt được.
- Trace: Các cạnh s→a:3,s→b:2,a→b:1,a→t:4,b→t:5. Theo topo s,a,b,t: dist[a]=3, dist[b]=max(2,4)=4, dist[t]=max(7,9)=9. Đường dài nhất là s-a-b-t.
- Lập luận: Mọi đường tới v kết thúc bằng một cạnh u→v; topo bảo đảm dist[u] đã tối ưu khi xét cạnh. Lấy max qua mọi tiền nhiệm tạo đường dài nhất. DAG là giả thiết then chốt.
- Chi phí: Sắp topo và nới lỏng tất cả cạnh tốn O(V+E) thời gian, O(V+E) bộ nhớ. Không cần Dijkstra; trọng số âm vẫn được phép.
- Biên cần kiểm: Đỉnh không tới được giữ âm vô cực, không cộng trọng số vào sentinel. Nếu có chu trình, đặc biệt chu trình dương, bài toán có thể không có đường dài nhất hữu hạn.

Ôn [bài học](/bai-hoc/hsg11-dp-tren-do-thi-phu-thuoc/).
