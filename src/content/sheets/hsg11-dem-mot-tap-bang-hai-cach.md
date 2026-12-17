---
title: "Tra nhanh – Chứng minh đẳng thức tổ hợp bằng cách đếm hai lần"
summary: "Tra nhanh: Chứng minh đẳng thức tổ hợp bằng cách đếm cùng một tập đối tượng hai lần."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-dem-mot-tap-bang-hai-cach"
---

## Tra nhanh
- Mô hình: Đẳng thức tổ hợp thường xuất hiện khi cùng một tập hữu hạn được đếm theo hai cách. Xét các cặp (i,S), trong đó S là tập con của [n] và i là một phần tử thuộc S.
- Quy tắc: Đếm theo kích thước S: với mỗi k có C(n,k) tập và mỗi tập đóng góp k cặp, tổng là Σ k·C(n,k). Đếm theo phần tử i trước: có n cách chọn i, rồi mỗi phần tử còn lại tùy chọn vào S, nên có n·2^(n−1) cặp.
- Trace: Với n=3, nhóm theo k cho 0·1+1·3+2·3+3·1=12. Chọn phần tử i trước cho 3·2²=12. Hai vế đếm cùng các cặp nên bằng nhau.
- Lập luận: Hai cách nhóm phân hoạch đúng cùng một tập cặp (i,S). Mỗi cặp được tính đúng một lần ở mỗi cách; vì vậy số lượng hai tổng bằng nhau, suy ra ΣkC(n,k)=n2^(n−1).
- Chi phí: Không cần thuật toán để chứng minh. Tính hai vế bằng số học chính xác; tổng có n+1 hạng, nhưng các số tổ hợp có thể rất lớn.
- Biên cần kiểm: Công thức áp dụng n≥1. Với n=0 không chọn được i nên vế phải cần xét riêng; tổng bên trái bằng 0. Không đếm nhầm các cặp mà i∉S.

Ôn [bài học](/bai-hoc/hsg11-dem-mot-tap-bang-hai-cach/).
