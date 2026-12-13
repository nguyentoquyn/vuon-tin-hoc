---
title: "Đếm cây có nhãn với dãy bậc đã cho"
summary: "Đổi bậc từng đỉnh thành tần suất trong mã Prüfer để áp dụng hệ số đa thức."
grades: [12]
topic: "Đếm cây có nhãn với dãy bậc đã cho"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","Prüfer","degree sequence","hệ số đa thức"]
---

## Sau bài này

Đổi bậc từng đỉnh thành tần suất trong mã Prüfer để áp dụng hệ số đa thức.

## Ý tưởng và điều kiện áp dụng

Cho các đỉnh có nhãn từ 1 đến n và d_i là bậc chỉ định cho đỉnh i. Với n≥2, dãy bậc hợp lệ khi mọi d_i≥1 và tổng bằng 2(n−1). Mã Prüfer có n−2 vị trí và nhãn i xuất hiện đúng d_i−1 lần. Mỗi thứ tự của đa tập nhãn là một mã riêng, ứng với đúng một cây. Vì các tần suất cộng thành n−2, số cây bằng (n−2)! chia cho tích (d_i−1)! trên mọi i.

Nếu điều kiện bậc sai, trả 0. Với n=1, có đúng một cây khi d_1=0. Để trả lời modulo số nguyên tố p>n−2, dùng bảng giai thừa và nghịch đảo giai thừa, sau đó nhân O(n) hệ số.

## Ví dụ có lời giải

Với năm đỉnh có bậc [3,2,1,1,1], mã dài 3 chứa nhãn 1 hai lần và nhãn 2 một lần. Vị trí của nhãn 2 có ba lựa chọn, cho các mã [2,1,1], [1,2,1], [1,1,2]. Có 3!/(2!·1!)=3 cây.

## Luyện tập

1. Có bao nhiêu cây với bậc [2,2,2,1,1]?
2. Có thể có cây với bậc [3,1,1,0] trên bốn đỉnh không?

## Đáp án

1. 6. Mã có ba ký tự phân biệt 1,2,3, nên có 3! thứ tự.
2. Không. Có một đỉnh bậc 0 và tổng bậc chỉ là 5, trong khi cây bốn đỉnh có tổng bậc 6.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cay-tu-ma-prufer/).
