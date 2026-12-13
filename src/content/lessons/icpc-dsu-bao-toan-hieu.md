---
title: "Duy trì ràng buộc hiệu giữa hai biến bằng DSU có thế"
summary: "Ghi chênh lệch từ mỗi đỉnh lên cha để kiểm nhất quán khi hợp nhóm."
grades: [12]
topic: "Duy trì ràng buộc hiệu giữa hai biến bằng DSU có thế"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","weighted DSU","potential difference"]
---

## Sau bài này

Ghi chênh lệch từ mỗi đỉnh lên cha để kiểm nhất quán khi hợp nhóm.

## Ý tưởng và điều kiện áp dụng

Lưu w[x]=giá trị(x)−giá trị(parent[x]). Sau find, lấy gốc và d[x]=giá trị(x)−giá trị(gốc). Với yêu cầu giá trị(y)−giá trị(x)=k và hai gốc khác nhau, nếu nối root_y dưới root_x thì w[root_y]=k+d[x]−d[y]. Nếu nối chiều ngược thì đổi dấu. Nếu cùng gốc, kiểm d[y]−d[x]=k. Khi nén đường, cộng thế trung gian trước khi đổi cha.

## Ví dụ có lời giải

Cho y−x=5 và z−y=2. Sau khi hợp, hiệu z−x là 7. Nếu xuất hiện ràng buộc z−x=8, nó mâu thuẫn với nhóm hiện có.

## Luyện tập

1. Nối root_y dưới root_x khi d[x]=3,d[y]=4 và k=6 thì w[root_y] bằng mấy?
2. Nếu đổi chiều nối hai gốc thì lưu 5 hay −5?

## Đáp án

1. 6+3−4=5.
2. Lưu −5, vì hiệu bị đảo chiều khi đổi cha.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dsu-bao-toan-hieu/).
