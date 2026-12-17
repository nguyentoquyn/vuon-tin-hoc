---
title: "Chứng minh đẳng thức tổ hợp bằng cách đếm hai lần"
summary: "Chứng minh đẳng thức tổ hợp bằng cách đếm cùng một tập đối tượng hai lần."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Chứng minh đẳng thức tổ hợp bằng cách đếm cùng một tập đối tượng hai lần.

## Bài toán và giả định
Đẳng thức tổ hợp thường xuất hiện khi cùng một tập hữu hạn được đếm theo hai cách. Xét các cặp (i,S), trong đó S là tập con của [n] và i là một phần tử thuộc S.

## Thiết kế lập luận
Đếm theo kích thước S: với mỗi k có C(n,k) tập và mỗi tập đóng góp k cặp, tổng là Σ k·C(n,k). Đếm theo phần tử i trước: có n cách chọn i, rồi mỗi phần tử còn lại tùy chọn vào S, nên có n·2^(n−1) cặp.

## Ví dụ từng bước
Với n=3, nhóm theo k cho 0·1+1·3+2·3+3·1=12. Chọn phần tử i trước cho 3·2²=12. Hai vế đếm cùng các cặp nên bằng nhau.

## Vì sao đúng
Hai cách nhóm phân hoạch đúng cùng một tập cặp (i,S). Mỗi cặp được tính đúng một lần ở mỗi cách; vì vậy số lượng hai tổng bằng nhau, suy ra ΣkC(n,k)=n2^(n−1).

## Độ phức tạp và biên
Không cần thuật toán để chứng minh. Tính hai vế bằng số học chính xác; tổng có n+1 hạng, nhưng các số tổ hợp có thể rất lớn. Công thức áp dụng n≥1. Với n=0 không chọn được i nên vế phải cần xét riêng; tổng bên trái bằng 0. Không đếm nhầm các cặp mà i∉S.

## Bài tập
1. Tính tổng Σ k·C(4,k) bằng đếm hai cách.
2. Trong 5 phần tử, số cặp (i,S) với i∈S và |S|=2 là bao nhiêu theo hai cách?

## Lời giải có giải thích
1. Chọn phần tử i trong 4 cách rồi chọn tùy ý tập con của 3 phần tử còn lại: 4·2³=32.
2. Theo tập S: C(5,2)·2=20. Theo i: chọn i trong 5 cách rồi chọn thêm một phần tử trong 4 cách, được 5·4=20.

Xem [cheatsheet](/cheatsheet/hsg11-dem-mot-tap-bang-hai-cach/).
