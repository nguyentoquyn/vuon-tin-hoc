---
title: "Thuật toán Mo trên cây – Truy vấn đường đi bằng Euler tour"
summary: "Dùng tính chẵn lẻ số lần xuất hiện để giữ đúng các đỉnh trên đường."
grades: [12]
topic: "Thuật toán Mo trên cây – Truy vấn đường đi bằng Euler tour"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","Mo on trees","Euler parity"]
---

## Sau bài này

Dùng tính chẵn lẻ số lần xuất hiện để giữ đúng các đỉnh trên đường.

## Ý tưởng và điều kiện áp dụng

Ghi mỗi đỉnh hai lần, khi vào tin[u] và khi ra tout[u]. Cho tin[u]≤tin[v]. Nếu u là LCA, đoạn đóng [tin[u],tin[v]] có số lần xuất hiện lẻ đúng cho các đỉnh trên đường. Nếu không, dùng [tout[u],tin[v]] và thêm LCA riêng trong lúc trả lời. Khi Mo dịch biên, mỗi lần gặp một ký hiệu u thì đảo trạng thái có mặt của u. Phù hợp các phép hỏi phụ thuộc tập đỉnh.

## Ví dụ có lời giải

Gốc 1 có con 2,3. Dãy sự kiện 1,2,2,3,3,1. Hỏi đường 2–3 dùng đoạn từ lần ra của 2 tới lần vào 3, cho hai đỉnh 2,3, rồi thêm LCA=1.

## Luyện tập

1. Hỏi đường 1–3 dùng đoạn nào?
2. Có dùng trực tiếp để ghép chữ theo đúng thứ tự đi trên đường không?

## Đáp án

1. Từ tin[1] đến tin[3], gồm 1,2,2,3. Đỉnh 2 bị đảo hai lần nên biến mất.
2. Không. Cấu trúc đảo chỉ giữ tập đỉnh; cần cấu trúc theo thứ tự nếu phép gộp không giao hoán.

Xem [phiếu tra nhanh](/cheatsheet/icpc-mo-tren-cay-doi-trang-thai/).
