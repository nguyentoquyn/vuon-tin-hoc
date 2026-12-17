---
title: "Tra nhanh – Thuật toán Mo trên cây – Truy vấn đường đi bằng Euler tour"
summary: "Dùng tính chẵn lẻ số lần xuất hiện để giữ đúng các đỉnh trên đường."
grades: [12]
topic: "Thuật toán Mo trên cây – Truy vấn đường đi bằng Euler tour"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","Mo on trees","Euler parity"]
lesson: "icpc-mo-tren-cay-doi-trang-thai"
---

## Tra nhanh

- Ghi thời điểm vào và ra.
- Đổi đầu để tin[u]≤tin[v].
- Nếu u là LCA, dùng hai tin.
- Nếu không, dùng tout[u] và tin[v].
- Đảo trạng thái theo từng ký hiệu.
- Thêm rồi bỏ LCA phụ khi cần.

Ôn [bài học](/bai-hoc/icpc-mo-tren-cay-doi-trang-thai/).
