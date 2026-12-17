---
title: "Dinic – Tìm luồng cực đại trên mạng"
summary: "Dựng đồ thị phân lớp và tìm luồng chặn trước khi chạy BFS lại."
grades: [12]
topic: "Dinic – Tìm luồng cực đại trên mạng"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","luồng cực đại","Dinic"]
---

## Sau bài này

Dựng đồ thị phân lớp và tìm luồng chặn trước khi chạy BFS lại.

## Ý tưởng và điều kiện áp dụng

BFS trên cạnh có dung lượng dư dương cho độ sâu từng đỉnh. Trong một pha, DFS chỉ dùng cạnh tiến đúng một tầng. Khi không còn đường hợp lệ từ nguồn đến đích, luồng hiện có trong pha là luồng chặn. Con trỏ cạnh hiện hành giúp khỏi xét lại cạnh đã cạn hoặc đã dẫn vào ngõ cụt trong pha. Sau pha thành công, khoảng cách tầng đến đích tăng nếu đích vẫn tới được. Cận tổng quát là O(V²E) thời gian với danh sách kề và O(V+E) bộ nhớ.

## Ví dụ có lời giải

Nguồn nối a và b, mỗi cạnh dung lượng 2. Hai cạnh a→t và b→t đều dung lượng 1. Tầng 0 gồm s, tầng 1 gồm a và b, tầng 2 gồm t. Hai lượt đẩy 1 đơn vị làm cả hai cạnh vào t bão hòa. BFS tiếp theo không tới t, nên luồng cực đại là 2.

## Luyện tập

1. Nếu tăng dung lượng b→t lên 3, luồng cực đại là bao nhiêu?
2. Một cạnh dư nối tầng 2 về tầng 1 có dùng trong DFS của pha hiện tại không?

## Đáp án

1. 3 vì nhánh a gửi 1 và nhánh b bị cạnh s→b giới hạn ở 2.
2. Không. BFS sau có thể phát hiện một phân tầng khác cho mạng dư mới.

Xem [phiếu tra nhanh](/cheatsheet/icpc-luong-dinic/).
