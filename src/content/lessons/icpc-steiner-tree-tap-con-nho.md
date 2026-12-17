---
title: "Cây Steiner – Nối các đỉnh cho trước với chi phí nhỏ nhất"
summary: "Gộp hai nhóm đỉnh bắt buộc tại một đỉnh chung, rồi lan chi phí bằng Dijkstra đa nguồn."
grades: [12]
topic: "Cây Steiner – Nối các đỉnh cho trước với chi phí nhỏ nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","Steiner tree","Dreyfus–Wagner","DP tập con"]
---

## Sau bài này

Gộp hai nhóm đỉnh bắt buộc tại một đỉnh chung, rồi lan chi phí bằng Dijkstra đa nguồn.

## Ý tưởng và điều kiện áp dụng

Cho đồ thị vô hướng với trọng số không âm và k≥1 đỉnh bắt buộc (terminal). Có thể dùng các đỉnh khác làm điểm trung chuyển. Đặt dp[S][v] là chi phí nhỏ nhất để nối mọi terminal trong S cùng với v.

Nếu S chỉ gồm terminal t, đặt chi phí ban đầu 0 tại t và vô cực ở nơi khác. Với S lớn hơn, tại mỗi u lấy min của dp[A][u]+dp[S trừ A][u] trên mọi phân hoạch thành hai tập khác rỗng. Sau đó chạy Dijkstra đa nguồn với mỗi đỉnh u có chi phí ban đầu hữu hạn. Giá trị ở v là chi phí tốt nhất sau khi cho phép thêm đường từ một điểm gộp u đến v.

Lấy một cây tối ưu đã bỏ các nhánh thừa và đặt gốc tại v. Đi từ v theo nhánh duy nhất còn chứa terminal cho đến khi gặp đỉnh u thuộc S hoặc gặp đỉnh u có ít nhất hai nhánh con chứa terminal, tùy sự kiện nào đến trước. Kiểm tra cả v trước khi đi. Nếu u thuộc S, tách S thành {u} và các terminal còn lại. Nếu u là điểm tách nhánh, lấy các terminal của một nhánh làm nhóm thứ nhất và gom các nhánh khác vào nhóm thứ hai. Hai phần gộp tại u và đường u–v cho một ứng viên có chi phí không lớn hơn cây tối ưu. Ngược lại, hợp hai cây con và đường nối của mỗi ứng viên luôn nối được S cùng v. Với trọng số không âm, bỏ các cạnh thừa để thu về một cây có chi phí không vượt ứng viên. Lấy dp[tất cả][t] tại một terminal bất kỳ. Cận thời gian với heap là O(3^k·V + 2^k·(V+E)·log(V+E+1)) và bộ nhớ DP O(2^k·V).

## Ví dụ có lời giải

Ba terminal A,B,C nối với trung tâm X, mỗi cạnh giá 2. Giữa mỗi cặp terminal còn có cạnh trực tiếp giá 5. Tại X, gộp A và B tốn 4, rồi ghép C được 6. Mọi cách có dùng cạnh trực tiếp cần thêm ít nhất 2 đơn vị để nối terminal còn lại, nên cây qua X đạt tối ưu.

Trên đường v–a–b với S={a,b}, điểm gộp là a, terminal đầu tiên gặp từ v. Nhóm {a} có giá 0 tại a. Nhóm {b} dùng đoạn a–b, rồi đường a–v nối kết quả về v.

## Luyện tập

1. Nếu chỉ cần nối A và C, chi phí là bao nhiêu?
2. Nếu một terminal nằm ở thành phần liên thông khác mọi terminal còn lại, DP trả gì?

## Đáp án

1. 4. Đường A–X–C rẻ hơn cạnh trực tiếp giá 5.
2. Vô cực. Không thể gộp đủ các terminal tại cùng một đỉnh.

Xem [phiếu tra nhanh](/cheatsheet/icpc-steiner-tree-tap-con-nho/). Đọc thêm về [thuật toán Dreyfus–Wagner](https://d-nb.info/986818313/34#page=37).
