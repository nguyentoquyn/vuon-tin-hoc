---
title: "Cây khối khớp – Đường đi có bắt buộc qua một đỉnh?"
summary: "Tách các khối hai liên thông theo đỉnh rồi kiểm đường trong cây đại diện."
grades: [12]
topic: "Cây khối khớp – Đường đi có bắt buộc qua một đỉnh?"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","block-cut tree","articulation"]
---

## Sau bài này

Tách các khối hai liên thông theo đỉnh rồi kiểm đường trong cây đại diện.

## Ý tưởng và điều kiện áp dụng

Với đồ thị vô hướng liên thông đơn, mỗi khối là một thành phần song liên thông theo đỉnh, coi cạnh cầu hoặc đỉnh cô lập là khối riêng. DFS low-link giữ ngăn xếp cạnh và tách một khối khi low[v]≥tin[u] ở cạnh cây u→v. Tạo nút khối và nút điểm khớp, nối khi điểm khớp thuộc khối. Đỉnh không khớp gắn vào khối duy nhất. Với x khác hai đầu a,b, mọi đường a–b buộc qua x khi x là điểm khớp nằm trên đường giữa hai đại diện.

## Ví dụ có lời giải

Tam giác {1,2,3} và tam giác {3,4,5} chung đỉnh 3. Cây đại diện là khối đầu–3–khối sau. Từ 1 đến 5 phải qua 3, nhưng từ 1 đến 2 có thể đi trực tiếp.

## Luyện tập

1. Xóa đỉnh 2 có làm mất kết nối giữa 1 và 5 không?
2. Truy vấn x bằng đầu a có cần kiểm cây không?

## Đáp án

1. Không. Còn đường 1→3→5.
2. Không. Nếu đề hỏi xóa x, chính đầu a bị xóa, nên xử lý riêng theo quy ước.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-khoi-cat-truy-van-di-qua/).
