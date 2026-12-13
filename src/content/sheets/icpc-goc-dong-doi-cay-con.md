---
title: "Tra nhanh · Trả lời truy vấn cây con khi đổi gốc"
summary: "Dùng cây gốc cố định để quy truy vấn về cây con gốc hoặc phần bù."
grades: [12]
topic: "Trả lời truy vấn cây con khi đổi gốc"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","dynamic root","subtree query"]
lesson: "icpc-goc-dong-doi-cay-con"
---

## Tra nhanh

- Giữ một gốc tiền xử lý.
- u=r thì lấy toàn cây.
- u không chứa r thì dùng cây con cũ.
- Nếu chứa r, tìm con đi về r.
- Lấy phần bù cây con của con đó.
- Dùng DFS và nâng nhị phân.

Ôn [bài học](/bai-hoc/icpc-goc-dong-doi-cay-con/).
