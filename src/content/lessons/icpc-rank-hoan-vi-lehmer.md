---
title: "Xếp hạng và dựng lại hoán vị bằng mã Lehmer"
summary: "Đếm phần tử nhỏ hơn chưa dùng để viết hạng dưới dạng cơ số giai thừa."
grades: [12]
topic: "Xếp hạng và dựng lại hoán vị bằng mã Lehmer"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","Lehmer code","factorial number system"]
---

## Sau bài này

Đếm phần tử nhỏ hơn chưa dùng để viết hạng dưới dạng cơ số giai thừa.

## Ý tưởng và điều kiện áp dụng

Đánh hạng từ 0 trong thứ tự từ điển của hoán vị 1..n. Ở vị trí i, đếm c_i là số giá trị chưa dùng nhỏ hơn giá trị đang chọn. Mỗi lựa chọn nhỏ hơn cho (n−i−1)! cách kết thúc, với i đếm từ 0. Cộng c_i nhân trọng số giai thừa. Giải hạng bằng chia lấy thương cho giai thừa rồi chọn phần tử chưa dùng theo hạng tương ứng. Fenwick hỗ trợ đếm và chọn trong O(log n) mỗi bước.

## Ví dụ có lời giải

Hoán vị [3,1,2] có hai giá trị nhỏ hơn 3 chưa dùng ở bước đầu, góp 2·2!=4. Hai bước sau chọn nhỏ nhất, nên hạng 4.

## Luyện tập

1. Hạng 5 của n=3 là hoán vị nào?
2. Nếu có phần tử lặp, trọng số (n−i−1)! còn đúng không?

## Đáp án

1. [3,2,1], hoán vị cuối cùng theo thứ tự từ điển.
2. Không. Phải chia số hoán vị còn lại theo giai thừa tần suất của giá trị trùng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-rank-hoan-vi-lehmer/).
