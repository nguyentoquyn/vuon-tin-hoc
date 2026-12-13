---
title: "Đếm đường đi tránh điểm cấm bằng cách trừ phần đi qua điểm"
summary: "Đếm đường tránh một điểm bằng tổng số đường trừ số đường đi qua đó."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm đường tránh một điểm bằng tổng số đường trừ số đường đi qua đó.

## Bài toán và giả định
Từ (0,0) tới (R,C), chỉ đi xuống/phải. Số đường tránh điểm c bằng tổng số đường trừ số đường qua c; các đường qua c tách thành đoạn đầu và đoạn cuối.

## Thiết kế
P((r,c),(u,v))=C((u−r)+(v−c),u−r) nếu u≥r và v≥c, ngược lại 0. Nếu c nằm trong miền đi được, số qua c bằng P(start,c)·P(c,end).

## Ví dụ từng bước
Từ (0,0) tới (2,1) có C(3,2)=3 đường. Qua điểm (1,0) có C(1,1)=1 đường tới điểm nhân C(2,1)=2 đường tới đích, tổng 2. Tránh điểm còn 3−2=1 đường.

## Vì sao đúng
Mọi đường qua c tách duy nhất thành một tiền tố và hậu tố; ghép hai đoạn tạo một đường qua c nên số trường hợp là tích. Phần còn lại là tổng trừ nhóm qua điểm.

## Độ phức tạp và biên
Tính tổ hợp O(min(R,C)); với nhiều điểm cấm, phép trừ từng điểm có thể đếm trùng. Khi đó dùng DP hoặc bao trừ. Nếu điểm nằm ngoài hình chữ nhật đơn điệu giữa đầu và đích thì không đường nào qua nó. Chỉ xét các bước xuống/phải; không có đi vòng.

## Bài tập
1. Từ (0,0) đến (2,1), có bao nhiêu đường tránh (1,0)?
2. Điểm cấm (3,0) có thể nằm trên đường từ (0,0) đến (2,1) không?

## Lời giải có giải thích
1. 1 đường. Tổng 3; có 1·2=2 đường qua điểm cấm.
2. Không thể đi lên từ hàng 3 về hàng 2, nên số đường qua điểm bằng 0.

Xem [cheatsheet](/cheatsheet/hsg11-duong-di-tranh-mot-diem/).
