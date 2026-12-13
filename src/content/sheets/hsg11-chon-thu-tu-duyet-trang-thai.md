---
title: "Tra nhanh: Chọn thứ tự tính để mọi trạng thái phụ thuộc đã có"
summary: "Tra nhanh: Sắp thứ tự trạng thái trên DAG để mọi giá trị tiền nhiệm có sẵn trước khi tính."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
lesson: "hsg11-chon-thu-tu-duyet-trang-thai"
---

## Tra nhanh
- Mô hình: Cho đồ thị có hướng không chu trình (DAG). Mỗi đỉnh v có trạng thái f[v] phụ thuộc vào các đỉnh u có cạnh u→v; ở ví dụ, f[v] là số đường đi từ nguồn s tới v.
- Quy tắc: Tìm thứ tự topo sao cho u đứng trước v nếu có cạnh u→v. Đặt f[s]=1, đỉnh khác bằng 0; duyệt theo thứ tự topo và cộng f[u] vào từng đỉnh kề. Mỗi đường tới v được phân theo cạnh cuối u→v.
- Trace: Với s→a, s→b, a→b, a→t, b→t, thứ tự s,a,b,t hợp lệ. Ta có f[s]=1, f[a]=1, f[b]=1+f[a]=2, f[t]=f[a]+f[b]=3. Ba đường là s-a-t, s-b-t, s-a-b-t.
- Lập luận: Mọi đường tới v kết thúc bằng một cạnh u→v. Thứ tự topo bảo đảm f[u] đã biết trước v, nên mỗi tiền tố được cộng đúng một lần. Nếu có chu trình, không tồn tại thứ tự topo và cách tính này không áp dụng trực tiếp.
- Chi phí: Sắp topo và lan truyền tốn O(V+E) thời gian, O(V+E) bộ nhớ với danh sách kề. Số đường có thể vượt kiểu số; dùng modulo hoặc kiểu đủ rộng theo đề.
- Biên cần kiểm: Đỉnh không tới được từ s giữ giá trị 0. Có thể có nhiều thứ tự topo. Kiểm tra đồ thị thật sự là DAG; nếu yêu cầu đường đi đơn trong đồ thị có chu trình thì bài toán có thể rất khác.

Ôn [bài học](/bai-hoc/hsg11-chon-thu-tu-duyet-trang-thai/).
