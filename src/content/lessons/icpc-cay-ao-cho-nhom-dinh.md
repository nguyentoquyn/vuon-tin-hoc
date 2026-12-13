---
title: "Dựng cây ảo từ một tập đỉnh truy vấn"
summary: "Giữ các đỉnh cần hỏi và tổ tiên chung cần thiết để thu nhỏ cây."
grades: [12]
topic: "Dựng cây ảo từ một tập đỉnh truy vấn"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","virtual tree","LCA"]
---

## Sau bài này

Giữ các đỉnh cần hỏi và tổ tiên chung cần thiết để thu nhỏ cây.

## Ý tưởng và điều kiện áp dụng

Sắp k đỉnh theo thời điểm vào DFS. Thêm LCA của từng cặp kề trong thứ tự đó, rồi sắp lại và bỏ trùng. Duyệt danh sách, dùng ngăn xếp để nối mỗi đỉnh tới tổ tiên gần nhất còn có mặt. Cạnh ảo đại diện cho cả một đoạn và giữ hiệu độ sâu, hoặc hiệu khoảng cách từ gốc nếu có trọng số. Có tối đa 2k−1 đỉnh với k>0.

## Ví dụ có lời giải

Gốc 1 có con 2,3. Đỉnh 2 có lá 4,5 và đỉnh 3 có lá 6. Với tập {4,5,6}, thêm LCA(4,5)=2 và LCA(5,6)=1. Cây ảo gồm 1–2, 2–4, 2–5 và 1–6 có độ dài 2.

## Luyện tập

1. Với tập chỉ có {4,5}, có cần giữ đỉnh 1 không?
2. Nếu 4 xuất hiện ba lần trong truy vấn có cần ba nút ảo không?

## Đáp án

1. Không nếu đề chỉ cần cây con nối 4 và 5. Gốc ảo là 2.
2. Không. Dùng một nút và lưu số lần xuất hiện nếu bài toán cần.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-ao-cho-nhom-dinh/).
