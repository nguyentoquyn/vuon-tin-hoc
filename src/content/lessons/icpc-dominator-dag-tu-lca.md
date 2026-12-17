---
title: "Tìm các đỉnh bắt buộc phải đi qua trên DAG"
summary: "Dựng cây dominator bằng cách lấy LCA của các tiền nhiệm tới được."
grades: [12]
topic: "Tìm các đỉnh bắt buộc phải đi qua trên DAG"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","dominator tree","DAG"]
---

## Sau bài này

Dựng cây dominator bằng cách lấy LCA của các tiền nhiệm tới được.

## Ý tưởng và điều kiện áp dụng

Đỉnh d thống trị v nếu mọi đường từ nguồn s đến v đi qua d. Giữ phần DAG tới được và xử lý tô pô. Với v≠s, các dominator nghiêm ngặt của v là giao tập dominator của mọi tiền nhiệm tới được. Trong cây dominator đã dựng, mỗi tập là đường từ gốc đến tiền nhiệm. Giao các đường kết ở LCA của các tiền nhiệm, nên đó là cha của v. Nâng nhị phân cập nhật mỗi nút cho O((V+E) log V).

## Ví dụ có lời giải

s→a,s→b,a→t,b→t. Cha dominator của a,b đều là s. LCA(a,b)=s nên s là cha t, còn a và b không bắt buộc.

## Luyện tập

1. Thêm đỉnh u chỉ có cạnh vào từ t thì cha dominator của u là ai?
2. Vì sao bỏ tiền nhiệm không tới được từ s?

## Đáp án

1. t. Mọi đường tới u phải đi qua tiền nhiệm duy nhất t.
2. Nó không xuất hiện trên bất kỳ đường nào từ s đến v, nên không thu hẹp giao.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dominator-dag-tu-lca/).
