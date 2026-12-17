---
title: "Tra nhanh – Ghép cặp có tổng trọng số lớn nhất trên cây"
summary: "Tính chênh lệch nếu ghép cha với đúng một con."
grades: [12]
topic: "Ghép cặp có tổng trọng số lớn nhất trên cây"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree matching","hậu thứ tự"]
lesson: "icpc-cay-dp-ghep-canh"
---

## Tra nhanh

- Free không ghép u với con.
- Best có thể ghép một con.
- Cơ sở là tổng Best của các con.
- Khi ghép v, đổi Best[v] thành Free[v]+w.
- Chỉ lấy một lợi tăng tốt nhất.
- Duyệt hậu thứ tự O(V).

Ôn [bài học](/bai-hoc/icpc-cay-dp-ghep-canh/).
