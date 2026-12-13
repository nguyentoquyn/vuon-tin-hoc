---
title: "Kiểm tra hai đoạn thẳng giao nhau bằng định hướng"
summary: "Tách giao cắt thật, chạm đầu và chồng đoạn bằng phép tính số nguyên."
grades: [12]
topic: "Kiểm tra hai đoạn thẳng giao nhau bằng định hướng"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","segment intersection","orientation"]
---

## Sau bài này

Tách giao cắt thật, chạm đầu và chồng đoạn bằng phép tính số nguyên.

## Ý tưởng và điều kiện áp dụng

Dấu của cross(B−A,C−A) cho biết C nằm phía nào của hướng A→B. Hai đoạn AB và CD cắt thực sự nếu C,D ở hai phía nghiêm ngặt của AB và A,B ở hai phía nghiêm ngặt của CD. Với định hướng bằng 0, kiểm điểm nằm trong hộp bao đóng của đoạn kia để nhận chạm hoặc chồng. Dùng kiểu đủ rộng cho phép trừ và tích.

## Ví dụ có lời giải

AB từ (0,0) tới (4,0), CD từ (2,−1) tới (2,3). C và D ở hai phía của AB, A và B ở hai phía của CD, nên giao tại (2,0).

## Luyện tập

1. AB như trên, CD=[(4,0),(6,0)] có giao không?
2. CD=[(5,0),(6,0)] cũng thẳng hàng. Vì sao không giao?

## Đáp án

1. Có. Hai đoạn chạm tại (4,0), nằm trong hộp bao của cả hai.
2. Hộp bao theo x không giao, nên không điểm đầu nào nằm trên đoạn còn lại.

Xem [phiếu tra nhanh](/cheatsheet/icpc-giao-doan-thang-toa-do-nguyen/).
