---
title: "Tính khoảng cách đến một đích bằng đồ thị đảo"
summary: "Chạy một lượt từ đích trên cạnh đảo để trả lời cho nhiều điểm xuất phát."
grades: [12]
topic: "Tính khoảng cách đến một đích bằng đồ thị đảo"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","đảo cạnh","đa truy vấn"]
---

## Sau bài này

Chạy một lượt từ đích trên cạnh đảo để trả lời cho nhiều điểm xuất phát.

## Ý tưởng và điều kiện áp dụng

Trong đồ thị có hướng, đảo tất cả cạnh và giữ nguyên trọng số. Mỗi đường u→t trong đồ thị gốc tương ứng với một đường t→u có cùng chi phí trong đồ thị đảo. Chạy BFS cho cạnh đồng giá hoặc Dijkstra cho trọng số không âm. Sau tiền xử lý, mỗi câu hỏi khoảng cách được đọc trong O(1). Nếu cần đường đi từ u đến t, cha của u trong cây trên đồ thị đảo là bước kế tiếp ở đồ thị gốc.

## Ví dụ có lời giải

a→b giá 2, b→t giá 3, a→t giá 8. Đảo cạnh và chạy từ t: dist[b]=3, dist[a]=min(8,3+2)=5. Cha của a trong đường đảo là b, đúng là bước gốc a→b.

## Luyện tập

1. Nếu có t→c nhưng không có đường từ c đến t, kết quả cho c là gì?
2. Nhiều đích t và muốn khoảng cách đến đích gần nhất thì làm thế nào?

## Đáp án

1. Không tới được. Cạnh t→c trở thành c→t nên không mở đường từ t tới c trong đồ thị đảo.
2. Khởi tạo mọi đích với khoảng cách 0 trên đồ thị đảo rồi chạy thuật toán đa nguồn.

Xem [phiếu tra nhanh](/cheatsheet/icpc-duong-ngan-nhat-da-dich-nguoc/).
