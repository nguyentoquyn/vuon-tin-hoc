---
title: "Hopcroft–Karp – Ghép cặp lớn nhất trên đồ thị hai phía"
summary: "Tìm đồng thời nhiều đường tăng ngắn nhất để tăng tốc ghép cặp."
grades: [12]
topic: "Hopcroft–Karp – Ghép cặp lớn nhất trên đồ thị hai phía"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","Hopcroft–Karp","matching"]
---

## Sau bài này

Tìm đồng thời nhiều đường tăng ngắn nhất để tăng tốc ghép cặp.

## Ý tưởng và điều kiện áp dụng

Đường tăng bắt đầu ở đỉnh trái tự do và kết thúc ở đỉnh phải tự do, luân phiên cạnh chưa ghép và đã ghép. Mỗi pha BFS tìm độ dài đường tăng ngắn nhất. DFS tìm một họ tối đại các đường tăng ngắn nhất không giao đỉnh theo lớp rồi đảo trạng thái cạnh trên chúng. Số pha là O(√V), mỗi pha xét O(V+E) nếu dùng con trỏ và đánh dấu ngõ cụt. Bỏ đỉnh cô lập hoặc tách chi phí khởi tạo để viết O(V+E√V).

## Ví dụ có lời giải

Ghép hiện có a–x, b chưa ghép. Có thêm b–x và a–y với y tự do. Đường b–x–a–y tăng kích thước từ 1 lên 2. Nếu có thêm c–z giữa hai đỉnh tự do, đường c–z ngắn hơn và được xử lý ở pha trước.

## Luyện tập

1. Khi đảo đường b–x–a–y, hai cạnh ghép mới là gì?
2. Khoảng cách đường tăng tính theo trọng số cạnh phải không?

## Đáp án

1. b–x và a–y. Cạnh a–x được bỏ ghép.
2. Không. Bài toán cần tìm bộ ghép có số cặp lớn nhất. BFS đo độ dài đường tăng bằng số cạnh.

Xem [phiếu tra nhanh](/cheatsheet/icpc-hopcroft-karp/).
