---
title: "Phân rã trọng tâm – Đếm cặp đỉnh cách nhau k cạnh"
summary: "Ghép tần suất độ sâu từ các nhánh khác nhau tại mỗi tâm phân rã."
grades: [12]
topic: "Phân rã trọng tâm – Đếm cặp đỉnh cách nhau k cạnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","centroid decomposition","đếm cặp"]
---

## Sau bài này

Ghép tần suất độ sâu từ các nhánh khác nhau tại mỗi tâm phân rã.

## Ý tưởng và điều kiện áp dụng

Tại tâm c của thành phần, khởi tạo freq[0]=1 cho chính c. Xét từng nhánh. Với đỉnh có độ sâu d trong nhánh, cộng freq[K−d] của các nhánh đã xử lý trước. Sau khi đếm cả nhánh mới nhập độ sâu vào freq. Cặp cùng một nhánh được xử lý ở lần phân rã thấp hơn. Mỗi đường được đếm ở đúng mức đầu tiên có tâm nằm trên đường, đạt O(V log V) với thao tác tần suất O(1).

## Ví dụ có lời giải

Cây sao có ba lá a,b,c và K=2. Nhánh a chưa gặp lá nào, nhánh b gặp a, nhánh c gặp a,b. Tổng 0+1+2=3 cặp.

## Luyện tập

1. Với cây sao đó và K=1, có bao nhiêu cặp?
2. Tại sao không thêm độ sâu vào freq ngay khi vừa đếm một đỉnh?

## Đáp án

1. 3, mỗi lá ghép với tâm nhờ freq[0]=1.
2. Có thể ghép hai đỉnh cùng nhánh dù đường giữa chúng không đi qua tâm.

Xem [phiếu tra nhanh](/cheatsheet/icpc-so-cap-khoang-cach-k-tren-cay/).
