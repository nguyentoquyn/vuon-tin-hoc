---
title: "Kiểm tra một đỉnh có nằm trên đường đi giữa hai đỉnh"
summary: "Dùng đẳng thức khoảng cách để kiểm tra một đỉnh thuộc đường đơn."
grades: [12]
topic: "Kiểm tra một đỉnh có nằm trên đường đi giữa hai đỉnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree path","distance"]
---

## Sau bài này

Dùng đẳng thức khoảng cách để kiểm tra một đỉnh thuộc đường đơn.

## Ý tưởng và điều kiện áp dụng

Trong cây có cạnh độ dài dương, đường đơn a–b duy nhất. Tính dist(a,b)=D[a]+D[b]−2D[LCA(a,b)], với D là khoảng cách từ gốc. Đỉnh x thuộc đường khi dist(a,x)+dist(x,b)=dist(a,b). Nếu x ngoài đường, tuyến qua x phải đi qua nhánh nối x tới đường hai lần, làm tổng tăng. Với cạnh giá 0, dùng khoảng cách theo số cạnh để giữ kiểm tra chắc chắn.

## Ví dụ có lời giải

Cây có a–p giá 2, p–b giá 3, p–x giá 4. dist(a,b)=5. Qua p có 2+3=5. Qua x có 6+7=13 nên x không thuộc đường.

## Luyện tập

1. Nếu để p–x giá 0, so tổng trọng số có kết luận sai không?
2. Đỉnh a có thuộc đường từ a đến b không?

## Đáp án

1. Có. Tổng qua x vẫn bằng 5 mặc dù x nằm ngoài đường. Đổi sang số cạnh để kiểm.
2. Có. dist(a,a)=0, nên đẳng thức luôn đúng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-moi-nhan-tu-lca/).
