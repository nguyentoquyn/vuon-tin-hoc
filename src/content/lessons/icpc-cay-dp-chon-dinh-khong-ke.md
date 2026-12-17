---
title: "Tập độc lập có tổng trọng số lớn nhất trên cây"
summary: "Giữ hai giá trị cho mỗi cây con theo việc chọn hoặc bỏ gốc."
grades: [12]
topic: "Tập độc lập có tổng trọng số lớn nhất trên cây"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree DP","independent set"]
---

## Sau bài này

Giữ hai giá trị cho mỗi cây con theo việc chọn hoặc bỏ gốc.

## Ý tưởng và điều kiện áp dụng

Đặt A[u] là tốt nhất khi chọn u, B[u] khi bỏ u. Khi chọn u, mọi con trực tiếp v bị bỏ, nên A[u]=w[u]+ΣB[v]. Khi bỏ u, mỗi con có thể chọn cách tốt hơn, nên B[u]=Σmax(A[v],B[v]). Đọc theo hậu thứ tự trong O(V). Với trọng số âm và cho phép tập rỗng, B của lá là 0 để không buộc chọn.

## Ví dụ có lời giải

Gốc có trọng số 7 và hai lá có trọng số 4 và 5. A[gốc]=7, B[gốc]=4+5=9. Em chọn hai lá.

## Luyện tập

1. Nếu hai lá lần lượt nặng −1 và 2, đáp án là gì?
2. Nếu chỉ còn một đỉnh trọng số âm và phải chọn đúng một đỉnh thì đáp án là gì?

## Đáp án

1. 7, vì bỏ gốc cho nhiều nhất 0+2=2.
2. Trọng số của đỉnh. Công thức chọn tập rỗng phải điều chỉnh theo điều kiện bắt buộc chọn.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-dp-chon-dinh-khong-ke/).
