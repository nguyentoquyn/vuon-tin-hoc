---
title: "Wavelet Tree – Đếm phần tử trong đoạn theo giá trị"
summary: "Chiếu đoạn vị trí qua cây phân vùng giá trị để trả lời tần suất và truy vấn khoảng giá trị."
grades: [12]
topic: "Wavelet Tree – Đếm phần tử trong đoạn theo giá trị"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","wavelet tree","range frequency","range count"]
---

## Sau bài này

Chiếu đoạn vị trí qua cây phân vùng giá trị để trả lời tần suất và truy vấn khoảng giá trị.

## Ý tưởng và điều kiện áp dụng

Truy vấn cho đoạn vị trí [l,r) và khoảng giá trị [A,B). Nén tọa độ để phân mỗi miền giá trị thành hai nửa. Tại mỗi nút, phân hoạch ổn định các phần tử và lưu L[i], số phần tử đi trái trong i vị trí đầu. Khi chiếu [l,r), nhánh trái nhận [L[l],L[r]), nhánh phải nhận [l−L[l],r−L[r]).

Trong truy vấn, trả 0 nếu đoạn vị trí rỗng hoặc miền giá trị của nút nằm ngoài [A,B). Khi cả miền nằm trong khoảng hỏi, cộng ngay r−l. Các nút giao một phần mới cần đi xuống. Ở mỗi tầng chỉ có tối đa hai nút bị cắt bởi biên của khoảng [A,B), nên thời gian O(1+log σ) với σ giá trị phân biệt. Để đếm một giá trị riêng, tìm giá trị đó trong bảng giá trị đã nén. Nếu vắng mặt, trả 0. Nếu có, chiếu xuống lá tương ứng và đọc độ dài đoạn cuối.

## Ví dụ có lời giải

Dãy [4,1,3,2,3], ngưỡng ở gốc là 2, nên L=[0,0,1,1,2,2]. Xét [1,5) và hỏi các giá trị trong [2,4). Đoạn nhánh trái là [0,2), chứa [1,2] và góp một số 2. Đoạn nhánh phải là [1,3), chứa [3,3] và góp hai số 3. Tổng cộng 3.

## Luyện tập

1. Trong đoạn vị trí [1,5) trên, các giá trị 3 và 5 xuất hiện bao nhiêu lần?
2. Vì sao có thể trả r−l ngay khi toàn miền giá trị của nút nằm trong khoảng hỏi?

## Đáp án

1. Giá trị 3 xuất hiện hai lần. Khi chiếu đến lá 3, đoạn cuối chứa cả hai bản sao. Giá trị 5 vắng mặt trong bảng giá trị đã nén, nên xuất hiện 0 lần.
2. Mỗi vị trí còn lại tại nút vừa thuộc đoạn vị trí gốc, vừa có giá trị nằm trong khoảng hỏi.

Xem [phiếu tra nhanh](/cheatsheet/icpc-wavelet-tree-phan-tu-thu-k/).
