---
title: "Small-to-large – Gộp bảng đếm màu của các cây con"
summary: "Đếm số màu khác nhau ở mỗi cây con bằng cách chuyển phần nhỏ hơn."
grades: [12]
topic: "Small-to-large – Gộp bảng đếm màu của các cây con"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","small to large","bản đồ cây"]
---

## Sau bài này

Đếm số màu khác nhau ở mỗi cây con bằng cách chuyển phần nhỏ hơn.

## Ý tưởng và điều kiện áp dụng

Sau khi xử lý các con, giữ tập màu của cây con có nhiều đỉnh nhất. Chèn phần tử của mọi tập từ các cây con còn lại rồi thêm màu của u. Lưu đáp án trước khi đem tập này gộp ở cha. Với tập hợp, có thể quy chi phí mỗi lần duyệt tập nhỏ cho các đỉnh trong cây con chứa ít đỉnh hơn khi gộp theo kích thước cây con. Khi đổi bên, mỗi đỉnh bị tính lại tối đa O(log V) lần. Dùng tập có thứ tự cho cận O(V log²V).

## Ví dụ có lời giải

Gốc đỏ, hai con có tập màu {đỏ,xanh} và {xanh,vàng}. Sau gộp có {đỏ,xanh,vàng}. Thêm màu gốc đỏ không làm tăng kích thước, đáp án gốc là 3.

## Luyện tập

1. Nếu tất cả đỉnh có một màu duy nhất thì mỗi đáp án là bao nhiêu?
2. Có thể giữ tham chiếu tới tập của con rồi đọc lại kích thước sau khi đã gộp tại cha không?

## Đáp án

1. 1. Mỗi cây con chứa ít nhất đỉnh gốc của nó.
2. Không an toàn, vì cha có thể tái dùng và sửa chính tập đó. Hãy lưu số trước.

Xem [phiếu tra nhanh](/cheatsheet/icpc-hop-map-cay-con/).
