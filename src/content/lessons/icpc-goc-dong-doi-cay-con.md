---
title: "Trả lời truy vấn cây con khi đổi gốc"
summary: "Dùng cây gốc cố định để quy truy vấn về cây con gốc hoặc phần bù."
grades: [12]
topic: "Trả lời truy vấn cây con khi đổi gốc"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","dynamic root","subtree query"]
---

## Sau bài này

Dùng cây gốc cố định để quy truy vấn về cây con gốc hoặc phần bù.

## Ý tưởng và điều kiện áp dụng

Cố định gốc R và tiền xử lý DFS. Khi gốc truy vấn là r, cây con tại u gồm tất cả đỉnh nếu u=r. Nếu u không là tổ tiên của r theo gốc R, cây con u không đổi. Nếu u là tổ tiên thực sự của r, tìm con x của u nằm trên đường đến r bằng nâng nhị phân. Cây con mới của u là toàn bộ cây trừ cây con cũ của x.

## Ví dụ có lời giải

Cây 1–2–3 và 1–4, gốc ban đầu 1. Đổi gốc thành 3. Hỏi cây con 2: con x trên đường đến 3 là 3, nên lấy {1,2,4}.

## Luyện tập

1. Với gốc mới 3, cây con của 4 gồm gì?
2. Với tổng trọng số, tính tổng phần bù thế nào?

## Đáp án

1. Chỉ {4}, vì 4 không là tổ tiên của 3 trong cây gốc 1.
2. Lấy tổng toàn cây trừ tổng cây con cũ của x.

Xem [phiếu tra nhanh](/cheatsheet/icpc-goc-dong-doi-cay-con/).
