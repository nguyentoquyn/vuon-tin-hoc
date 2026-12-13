---
title: "Dựng hệ số tổ hợp từ tam giác Pascal"
summary: "Tính C(n,k) bằng truy hồi Pascal với hai cơ sở biên và lý giải qua việc cố định một phần tử."
grades: [11]
topic: "Tổ hợp và quy hoạch bảng HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "Pascal"]
---

## Mục tiêu
Dựng hàng n của tam giác Pascal, dùng đối xứng và truy hồi để tính hệ số mà không cần giai thừa.

## Truy hồi
C(n,k)=C(n-1,k-1)+C(n-1,k). Xét một phần tử đặc biệt: tập con k phần tử hoặc chứa nó (chọn thêm k-1 trong n-1), hoặc không chứa nó (chọn k trong n-1). Hai trường hợp rời nhau và phủ hết. C(n,0)=C(n,n)=1; ngoài 0<=k<=n, giá trị bằng 0.

## Ví dụ có lời giải
Hàng n=5 là 1,5,10,10,5,1. Tính C(5,2)=C(4,1)+C(4,2)=4+6=10. Cũng có C(5,2)=C(5,3) vì mỗi cặp phần tử có phần bù gồm ba phần tử.

## Bài tập và lời giải
1. Tính C(6,2) từ hàng trước. Lời giải: C(5,1)+C(5,2)=5+10=15.
2. Vì sao C(5,0)=1? Lời giải: có đúng một tập con không chứa phần tử nào, tập rỗng.

Xem [cheatsheet](/cheatsheet/hsg11-tam-giac-pascal-va-truy-hoi-to-hop/).
