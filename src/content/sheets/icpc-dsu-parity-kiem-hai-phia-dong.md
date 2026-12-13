---
title: "Tra nhanh · Kiểm đồ thị hai phía khi thêm từng cạnh"
summary: "Ghi parity màu tới gốc để phát hiện cạnh buộc hai đỉnh cùng màu phải khác."
grades: [12]
topic: "Kiểm đồ thị hai phía khi thêm từng cạnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","parity DSU","bipartiteness"]
lesson: "icpc-dsu-parity-kiem-hai-phia-dong"
---

## Tra nhanh

- Mỗi cạnh yêu cầu XOR màu bằng 1.
- Lưu parity đến cha.
- XOR dọc đường đến gốc.
- Cùng gốc thì kiểm ràng buộc.
- Khác gốc thì tính parity nối.
- Lỗi không tự mất khi tiếp tục thêm cạnh.

Ôn [bài học](/bai-hoc/icpc-dsu-parity-kiem-hai-phia-dong/).
